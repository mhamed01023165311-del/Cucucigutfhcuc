import pkg from 'pg';
const { Pool } = pkg;

const connectionString = process.env.DATABASE_URL;

export const pool = connectionString
  ? new Pool({ connectionString })
  : null;

class MemoryDB {
  users: any[] = [];
  hotels: any[] = [];
  rooms: any[] = [];
  bookings: any[] = [];
  reviews: any[] = [];

  constructor() {
    this.seedDefaults();
  }

  seedDefaults() {
    const cities = ['Paris', 'Tokyo', 'New York', 'Santorini', 'Maldives', 'London', 'Rome', 'Dubai', 'Sydney', 'Zurich'];
    const hotelNames = [
      'The Grand Palace & Spa', 'Azure Horizon Resort', 'Mandarin Serenity', 'Ritz Carlton Heights',
      'The Peninsula Bay', 'St. Regis Royal', 'Four Seasons Skyline', 'Waldorf Astoria Plaza',
      'Belmond Cliffside Villa', 'Amanpulo Island Sanctuary', 'Rosewood Harbour', 'Capella Alpine Lodge',
      'Fairmont Gold Coast', 'InterContinental Palace', 'Shangri-La Horizon', 'Banyan Tree Oasis',
      'Six Senses Hideaway', 'W South Beach Luxury', 'Park Hyatt Opera', 'Mandarin Oriental Marina'
    ];
    const sampleImages = [
      [
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1200&q=80'
      ],
      [
        'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1561501900-3701fa6a0864?auto=format&fit=crop&w=1200&q=80'
      ],
      [
        'https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1618773928121-c32242e63f39?auto=format&fit=crop&w=1200&q=80'
      ]
    ];

    for (let i = 1; i <= 20; i++) {
      const city = cities[(i - 1) % cities.length];
      const hotel = {
        id: i,
        name: `${hotelNames[i - 1]} (${city})`,
        city: city,
        latitude: 48.8566 + (i * 0.01),
        longitude: 2.3522 + (i * 0.01),
        description: `Experience unparalleled luxury and breathtaking views at ${hotelNames[i - 1]}. Featuring world-class dining, spa, and personalized butler service.`,
        images: sampleImages[(i - 1) % sampleImages.length],
        amenities: ["WiFi", "Pool", "Spa", "Parking", "Gym", "Pet Friendly"],
        base_rating: Number((4.2 + (i % 8) * 0.1).toFixed(1)),
        manager_code: `PIN${1000 + i}`,
        manager_uid: `manager_uid_${i}`,
        created_at: new Date().toISOString()
      };
      this.hotels.push(hotel);

      // Add rooms with room numbers
      this.rooms.push({
        id: (i - 1) * 3 + 1,
        hotel_id: i,
        room_number: `10${i}`,
        room_type: 'Deluxe King Room',
        price_per_night: 250 + i * 25,
        max_occupancy: 2
      });
      this.rooms.push({
        id: (i - 1) * 3 + 2,
        hotel_id: i,
        room_number: `20${i}`,
        room_type: 'Executive Suite',
        price_per_night: 450 + i * 35,
        max_occupancy: 3
      });
      this.rooms.push({
        id: (i - 1) * 3 + 3,
        hotel_id: i,
        room_number: `30${i}`,
        room_type: 'Presidential Penthouse',
        price_per_night: 850 + i * 50,
        max_occupancy: 5
      });
    }

    this.users.push({
      id: 'admin_uid_123',
      email: 'admin@stayluxe.com',
      name: 'System Admin',
      role: 'ADMIN',
      created_at: new Date().toISOString()
    });
  }
}

export const memoryDb = new MemoryDB();
