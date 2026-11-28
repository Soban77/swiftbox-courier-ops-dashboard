require('dotenv').config();
const mongoose = require('mongoose');
const User = require('../models/User');
const Shipment = require('../models/Shipment');

const firstNames = ['Ali', 'Sara', 'Usman', 'Ayesha', 'Bilal', 'Zainab', 'Hamza', 'Fatima', 'Omar', 'Hira'];
const lastNames = ['Khan', 'Ahmed', 'Raza', 'Siddiqui', 'Malik', 'Tariq', 'Sheikh', 'Javed', 'Iqbal', 'Farooq'];
const streets = ['Shahrah-e-Faisal', 'Clifton Block 4', 'DHA Phase 6', 'Gulshan-e-Iqbal Block 13', 'PECHS Block 2', 'North Nazimabad Block H', 'Bahadurabad', 'Korangi Industrial Area', 'Saddar', 'Tariq Road'];
const statuses = ['pending', 'in-transit', 'delivered', 'cancelled'];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for seeding...');

    // Clear existing records
    await User.deleteMany({});
    await Shipment.deleteMany({});

    // Generate 50 sample users
    const usersToCreate = [];
    for (let i = 1; i <= 50; i++) {
      const first = firstNames[i % firstNames.length];
      const last = lastNames[(i * 3) % lastNames.length];
      usersToCreate.push({
        name: `${first} ${last}`,
        email: `dispatcher${i}@swiftbox.pk`,
        password: 'Password123!', // Will be hashed automatically by pre-save hook
        role: i === 1 ? 'admin' : 'dispatcher',
      });
    }

    // Use User.create so pre('save') password hashing runs on every record
    await User.create(usersToCreate);
    console.log('Inserted 50 sample users (Login test: dispatcher1@swiftbox.pk / Password123!)');

    // Generate 50 sample shipments spread across the last 24 hours
    const shipmentsToCreate = [];
    for (let i = 1; i <= 50; i++) {
      const first = firstNames[(i * 2) % firstNames.length];
      const last = lastNames[(i * 5) % lastNames.length];
      const street = streets[i % streets.length];
      const status = statuses[i % statuses.length];
      const hoursAgo = Math.floor(Math.random() * 24);

      shipmentsToCreate.push({
        shipmentId: `SBX-${String(1000 + i)}`,
        customer: `${first} ${last}`,
        address: `Plot ${10 + i}, ${street}, Karachi`,
        status,
        timestamp: new Date(Date.now() - hoursAgo * 60 * 60 * 1000),
      });
    }

    await Shipment.insertMany(shipmentsToCreate);
    console.log('Inserted 50 sample shipments.');

    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();