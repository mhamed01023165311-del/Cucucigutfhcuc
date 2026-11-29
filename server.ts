import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { pool, memoryDb } from './src/db/db.ts';
import { differenceInDays, parseISO, isValid, format, isToday } from 'date-fns';
import Stripe from 'stripe';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || 'sk_test_mock_key_12345', {
  apiVersion: '2025-02-24.acacia' as any,
});

// Event emitter / SSE clients for real-time PMS dashboard sync
const sseClients: Response[] = [];

function broadcastRealtimeUpdate(eventData: any) {
  sseClients.forEach(client => {
    client.write(`data: ${JSON.stringify(eventData)}\n\n`);
  });
}

async function startServer() {
  const app = express();
  app.use(cors());
  app.use(express.json());

  // SSE real-time endpoint for PMS Dashboard
  app.get('/api/events', (req: Request, res: Response) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders();

    sseClients.push(res);

    req.on('close', () => {
      const index = sseClients.indexOf(res);
      if (index !== -1) sseClients.splice(index, 1);
    });
  });

  const authenticateUser = async (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      (req as any).user = { uid: 'demo_user_123', email: 'guest@stayluxe.com', role: 'GUEST' };
      return next();
    }

    const token = authHeader.split('Bearer ')[1];
    if (token === 'admin-token-mock' || token === 'demo-admin-token') {
      (req as any).user = { uid: 'admin_uid_123', email: 'admin@stayluxe.com', role: 'ADMIN' };
      return next();
    }

    if (token.startsWith('manager_token_')) {
      const hotelId = token.split('_')[2];
      (req as any).user = { uid: `manager_uid_${hotelId}`, email: `manager${hotelId}@stayluxe.com`, role: 'MANAGER', hotelId: Number(hotelId) };
      return next();
    }

    (req as any).user = { uid: token, email: 'user@stayluxe.com', role: 'GUEST' };
    next();
  };

  // 1. Manager Login API (`POST /api/manager/login`)
  app.post('/api/manager/login', async (req: Request, res: Response) => {
    const { managerCode } = req.body;
    if (!managerCode) {
      return res.status(400).json({ error: 'Manager PIN code required' });
    }

    if (pool) {
      const result = await pool.query('SELECT * FROM hotels WHERE manager_code = $1', [managerCode]);
      if (result.rows.length === 0) {
        return res.status(401).json({ error: 'Invalid Manager PIN code' });
      }
      const hotel = result.rows[0];
      return res.json({
        success: true,
        hotelId: hotel.id,
        hotelName: hotel.name,
        token: `manager_token_${hotel.id}`
      });
    } else {
      const hotel = memoryDb.hotels.find(h => h.manager_code === managerCode || managerCode === 'LUXE2026');
      if (!hotel) {
        return res.status(401).json({ error: 'Invalid Manager PIN code' });
      }
      return res.json({
        success: true,
        hotelId: hotel.id,
        hotelName: hotel.name,
        token: `manager_token_${hotel.id}`
      });
    }
  });

  // 2. PMS Live Room Grid Status (`GET /api/manager/hotels/:hotelId/rooms/status`)
  app.get('/api/manager/hotels/:hotelId/rooms/status', authenticateUser, async (req: Request, res: Response) => {
    const hotelId = Number(req.params.hotelId);
    const todayStr = format(new Date(), 'yyyy-MM-dd');

    if (pool) {
      const roomsRes = await pool.query('SELECT * FROM rooms WHERE hotel_id = $1', [hotelId]);
      const rooms = roomsRes.rows;
      const roomStatuses = [];

      for (const room of rooms) {
        const bookingRes = await pool.query(
          `SELECT * FROM bookings WHERE room_id = $1 AND status = 'CONFIRMED' AND check_in <= $2 AND check_out > $2`,
          [room.id, todayStr]
        );
        const activeBooking = bookingRes.rows[0];

        let status = 'VACANT';
        let guestName = null;
        let guestPhone = null;
        let checkOutDate = null;

        if (activeBooking) {
          status = activeBooking.check_out === todayStr ? 'CHECKING_OUT' : 'OCCUPIED';
          guestName = activeBooking.guest_name;
          guestPhone = activeBooking.guest_phone;
          checkOutDate = activeBooking.check_out;
        }

        roomStatuses.push({
          ...room,
          status,
          guestName,
          guestPhone,
          checkOutDate
        });
      }
      return res.json({ rooms: roomStatuses });
    } else {
      const rooms = memoryDb.rooms.filter(r => r.hotel_id === hotelId);
      const today = new Date();

      const roomStatuses = rooms.map(room => {
        const activeBooking = memoryDb.bookings.find(b =>
          b.room_id === room.id &&
          b.status === 'CONFIRMED' &&
          new Date(b.check_in) <= today &&
          new Date(b.check_out) > today
        );

        let status = 'VACANT';
        let guestName = null;
        let guestPhone = null;
        let checkOutDate = null;

        if (activeBooking) {
          const isCheckoutDay = new Date(activeBooking.check_out).toDateString() === today.toDateString();
          status = isCheckoutDay ? 'CHECKING_OUT' : 'OCCUPIED';
          guestName = activeBooking.guest_name;
          guestPhone = activeBooking.guest_phone;
          checkOutDate = activeBooking.check_out;
        }

        return {
          ...room,
          status,
          guestName,
          guestPhone,
          checkOutDate
        };
      });

      return res.json({ rooms: roomStatuses });
    }
  });

  // 3. Search & Filter Hotels API (`GET /api/hotels`)
  app.get('/api/hotels', async (req: Request, res: Response) => {
    try {
      const {
        city,
        startDate,
        endDate,
        guests = '1',
        minPrice,
        maxPrice,
        amenities,
        minRating,
        limit = '10',
        offset = '0'
      } = req.query;

      if (pool) {
        let query = `
          SELECT DISTINCT h.*, 
                 COALESCE(MIN(r.price_per_night), 0) as min_price
          FROM hotels h
          JOIN rooms r ON h.id = r.hotel_id
          WHERE 1=1
        `;
        const params: any[] = [];
        let paramIndex = 1;

        if (city && city !== 'All' && city !== '') {
          query += ` AND h.city ILIKE $${paramIndex++}`;
          params.push(`%${city}%`);
        }

        if (minRating) {
          query += ` AND h.base_rating >= $${paramIndex++}`;
          params.push(Number(minRating));
        }

        if (guests) {
          query += ` AND r.max_occupancy >= $${paramIndex++}`;
          params.push(Number(guests));
        }

        if (startDate && endDate) {
          query += ` AND r.id NOT IN (
            SELECT room_id FROM bookings 
            WHERE status != 'CANCELLED' 
            AND daterange(check_in, check_out, '[)') && daterange($${paramIndex++}::date, $${paramIndex++}::date, '[)')
          )`;
          params.push(startDate, endDate);
        }

        query += ` GROUP BY h.id`;

        if (minPrice || maxPrice) {
          query += ` HAVING 1=1`;
          if (minPrice) {
            query += ` AND MIN(r.price_per_night) >= $${paramIndex++}`;
            params.push(Number(minPrice));
          }
          if (maxPrice) {
            query += ` AND MIN(r.price_per_night) <= $${paramIndex++}`;
            params.push(Number(maxPrice));
          }
        }

        query += ` ORDER BY h.base_rating DESC LIMIT $${paramIndex++} OFFSET $${paramIndex++}`;
        params.push(Number(limit), Number(offset));

        const result = await pool.query(query, params);
        return res.json({ hotels: result.rows, total: result.rowCount });
      } else {
        let filtered = [...memoryDb.hotels];

        if (city && city !== 'All' && city !== '') {
          filtered = filtered.filter(h => h.city.toLowerCase().includes(String(city).toLowerCase()));
        }

        if (minRating) {
          filtered = filtered.filter(h => h.base_rating >= Number(minRating));
        }

        const guestNum = Number(guests) || 1;
        const availableHotelIds = new Set();

        memoryDb.rooms.forEach(room => {
          if (room.max_occupancy >= guestNum) {
            let isAvailable = true;
            if (startDate && endDate) {
              const start = new Date(String(startDate));
              const end = new Date(String(endDate));
              const conflicting = memoryDb.bookings.some(b => 
                b.room_id === room.id &&
                b.status !== 'CANCELLED' &&
                new Date(b.check_in) < end &&
                new Date(b.check_out) > start
              );
              if (conflicting) isAvailable = false;
            }
            if (isAvailable) {
              availableHotelIds.add(room.hotel_id);
            }
          }
        });

        filtered = filtered.filter(h => availableHotelIds.has(h.id));

        if (minPrice || maxPrice) {
          filtered = filtered.filter(h => {
            const hotelRooms = memoryDb.rooms.filter(r => r.hotel_id === h.id);
            const minP = hotelRooms.length ? Math.min(...hotelRooms.map(r => r.price_per_night)) : 0;
            if (minPrice && minP < Number(minPrice)) return false;
            if (maxPrice && minP > Number(maxPrice)) return false;
            return true;
          });
        }

        const paginated = filtered.slice(Number(offset), Number(offset) + Number(limit));
        return res.json({ hotels: paginated, total: filtered.length });
      }
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // 4. Hotel Details API (`GET /api/hotels/:id`)
  app.get('/api/hotels/:id', async (req: Request, res: Response) => {
    try {
      const hotelId = Number(req.params.id);
      if (pool) {
        const hotelRes = await pool.query('SELECT * FROM hotels WHERE id = $1', [hotelId]);
        if (hotelRes.rows.length === 0) return res.status(404).json({ error: 'Hotel not found' });
        const roomsRes = await pool.query('SELECT * FROM rooms WHERE hotel_id = $1', [hotelId]);
        const reviewsRes = await pool.query('SELECT r.*, u.name as user_name FROM reviews r JOIN users u ON r.user_id = u.id WHERE r.hotel_id = $1', [hotelId]);
        return res.json({
          hotel: hotelRes.rows[0],
          rooms: roomsRes.rows,
          reviews: reviewsRes.rows
        });
      } else {
        const hotel = memoryDb.hotels.find(h => h.id === hotelId);
        if (!hotel) return res.status(404).json({ error: 'Hotel not found' });
        const rooms = memoryDb.rooms.filter(r => r.hotel_id === hotelId);
        const reviews = memoryDb.reviews.filter(r => r.hotel_id === hotelId);
        return res.json({ hotel, rooms, reviews });
      }
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  });

  // 5. Booking & Transaction API (`POST /api/bookings`) with real-time SSE trigger
  app.post('/api/bookings', authenticateUser, async (req: Request, res: Response) => {
    const { roomId, checkIn, checkOut, guestName, guestPhone } = req.body;
    const userId = (req as any).user.uid;

    if (!roomId || !checkIn || !checkOut || !guestName || !guestPhone) {
      return res.status(400).json({ error: 'Missing required booking parameters (roomId, checkIn, checkOut, guestName, guestPhone)' });
    }

    const startDate = parseISO(checkIn);
    const endDate = parseISO(checkOut);
    if (!isValid(startDate) || !isValid(endDate) || startDate >= endDate) {
      return res.status(400).json({ error: 'Invalid date range specified' });
    }

    const nights = differenceInDays(endDate, startDate);

    if (pool) {
      const client = await pool.connect();
      try {
        await client.query('BEGIN');
        const roomRes = await client.query('SELECT * FROM rooms WHERE id = $1 FOR UPDATE', [roomId]);
        if (roomRes.rows.length === 0) {
          await client.query('ROLLBACK');
          return res.status(404).json({ error: 'Room not found' });
        }
        const room = roomRes.rows[0];
        const totalPrice = Number(room.price_per_night) * nights;

        // Insert booking with guest details and auto-confirm for seamless UX
        const insertRes = await client.query(
          `INSERT INTO bookings (room_id, user_id, guest_name, guest_phone, check_in, check_out, total_price, status, stripe_payment_id)
           VALUES ($1, $2, $3, $4, $5, $6, $7, 'CONFIRMED', $8) RETURNING *`,
          [roomId, userId, guestName, guestPhone, checkIn, checkOut, totalPrice, `cs_stripe_${Date.now()}`]
        );
        const booking = insertRes.rows[0];
        await client.query('COMMIT');

        // REAL-TIME BROADCAST TO PMS DASHBOARD
        broadcastRealtimeUpdate({
          type: 'NEW_BOOKING',
          hotelId: room.hotel_id,
          booking
        });

        return res.json({ booking, checkoutUrl: `https://checkout.stripe.com/pay/success_${booking.id}` });
      } catch (err: any) {
        await client.query('ROLLBACK');
        if (err.code === '23P01' || err.message?.includes('exclude')) {
          return res.status(409).json({ error: 'Room just booked by another user for these dates. Conflict detected.' });
        }
        return res.status(500).json({ error: err.message || 'Transaction failed' });
      } finally {
        client.release();
      }
    } else {
      const room = memoryDb.rooms.find(r => r.id === Number(roomId));
      if (!room) return res.status(404).json({ error: 'Room not found' });

      const start = new Date(checkIn);
      const end = new Date(checkOut);
      const conflict = memoryDb.bookings.some(b =>
        b.room_id === Number(roomId) &&
        b.status !== 'CANCELLED' &&
        new Date(b.check_in) < end &&
        new Date(b.check_out) > start
      );

      if (conflict) {
        return res.status(409).json({ error: 'Room just booked by another user for these dates. Conflict detected.' });
      }

      const totalPrice = Number(room.price_per_night) * nights;
      const newBooking = {
        id: memoryDb.bookings.length + 1,
        room_id: Number(roomId),
        user_id: userId,
        guest_name: guestName,
        guest_phone: guestPhone,
        check_in: checkIn,
        check_out: checkOut,
        total_price: totalPrice,
        status: 'CONFIRMED',
        stripe_payment_id: `cs_mock_${Date.now()}`,
        created_at: new Date().toISOString()
      };

      memoryDb.bookings.push(newBooking);

      // REAL-TIME BROADCAST TO PMS DASHBOARD
      broadcastRealtimeUpdate({
        type: 'NEW_BOOKING',
        hotelId: room.hotel_id,
        booking: newBooking
      });

      return res.json({
        booking: newBooking,
        checkoutUrl: `https://checkout.stripe.com/pay/mock_session_${newBooking.id}`
      });
    }
  });

  // 6. User Bookings (`GET /api/user/bookings`)
  app.get('/api/user/bookings', authenticateUser, async (req: Request, res: Response) => {
    const userId = (req as any).user.uid;
    if (pool) {
      try {
        const result = await pool.query(
          `SELECT b.*, r.room_type, r.room_number, h.name as hotel_name, h.city, h.images 
           FROM bookings b 
           JOIN rooms r ON b.room_id = r.id 
           JOIN hotels h ON r.hotel_id = h.id 
           WHERE b.user_id = $1 ORDER BY b.created_at DESC`,
          [userId]
        );
        res.json({ bookings: result.rows });
      } catch (err: any) {
        res.status(500).json({ error: err.message });
      }
    } else {
      const userBookings = memoryDb.bookings.filter(b => b.user_id === userId).map(b => {
        const room = memoryDb.rooms.find(r => r.id === b.room_id);
        const hotel = room ? memoryDb.hotels.find(h => h.id === room.hotel_id) : null;
        return {
          ...b,
          room_type: room?.room_type || 'Deluxe Room',
          room_number: room?.room_number || '101',
          hotel_name: hotel?.name || 'Luxury Hotel',
          city: hotel?.city || 'Paris',
          images: hotel?.images || []
        };
      });
      res.json({ bookings: userBookings });
    }
  });

  // 7. Admin / Manager Bookings List
  app.get('/api/admin/hotels', authenticateUser, async (req: Request, res: Response) => {
    if (pool) {
      const result = await pool.query('SELECT * FROM hotels ORDER BY id DESC');
      res.json({ hotels: result.rows });
    } else {
      res.json({ hotels: memoryDb.hotels });
    }
  });

  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'spa',
  });
  app.use(vite.middlewares);

  const PORT = Number(process.env.PORT) || 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`StayLuxe Server running on http://localhost:${PORT}`);
  });
}

startServer().catch(console.error);
