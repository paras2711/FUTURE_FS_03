const mongoose = require('mongoose');
const User = require('../models/User');
const Lead = require('../models/Lead');
require('dotenv').config();

const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/titan_fitness_crm';

const seedData = async () => {
  try {
    console.log('Connecting to MongoDB database at:', mongoUri);
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB. Clearing existing database collection...');

    // Clear existing users and leads
    await User.deleteMany({});
    await Lead.deleteMany({});

    console.log('Creating default admin user...');
    // Default admin user (password hashing is handled by UserSchema.pre('save'))
    const admin = new User({
      username: 'admin',
      password: 'admin123'
    });
    await admin.save();
    console.log('Admin user created successfully! Username: admin, Password: admin123');

    console.log('Creating sample leads...');
    const sampleLeads = [
      {
        name: 'Rahul Sharma',
        email: 'rahul.sharma@example.com',
        phone: '9876543210',
        message: 'I am looking for personal training options for muscle building. What are the timings and cost?',
        type: 'contact',
        status: 'New',
        notes: []
      },
      {
        name: 'Aishwarya Sen',
        email: 'aishwarya.sen@example.com',
        phone: '8765432109',
        message: 'Interested in joining Pro membership plan.',
        type: 'membership',
        selectedPlan: 'Pro',
        status: 'Contacted',
        notes: [
          { text: 'Called Aishwarya. She is interested in morning batches (6 AM - 8 AM). Will call back to finalize admission on Monday.' }
        ]
      },
      {
        name: 'Vikram Malhotra',
        email: 'vikram.m@example.com',
        phone: '7654321098',
        message: 'Looking for a 1-day free trial before taking Elite membership.',
        type: 'membership',
        selectedPlan: 'Elite',
        status: 'Converted',
        notes: [
          { text: 'Offered free trial pass.' },
          { text: 'Completed trial session. He loved the premium equipment and signed up for 12 months Elite plan!' }
        ]
      },
      {
        name: 'Amit Patel',
        email: 'amit.patel@example.com',
        phone: '9988776655',
        message: 'Do you offer yoga classes? Let me know the batch details.',
        type: 'contact',
        status: 'Lost',
        notes: [
          { text: 'Sent details about Yoga classes via email and tried calling.' },
          { text: 'Spoke on call. Amit has joined another gym closer to his home. Lead marked as Lost.' }
        ]
      },
      {
        name: 'Priyanka Chopra',
        email: 'priyanka.c@example.com',
        phone: '9123456780',
        message: 'Interested in Weight Loss program.',
        type: 'contact',
        status: 'New',
        notes: []
      }
    ];

    await Lead.insertMany(sampleLeads);
    console.log(`Successfully seeded ${sampleLeads.length} sample leads!`);

    console.log('Database seeding completed successfully!');
    mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    if (mongoose.connection) {
      mongoose.connection.close();
    }
    process.exit(1);
  }
};

seedData();
