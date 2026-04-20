import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Table from './models/Table.js';
import connectDB from './config/db.js';

dotenv.config();

connectDB();

const tables = [
  {
    name: 'Window Seat View',
    capacity: 2,
    location: 'Near the main window with a city view',
    image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
  },
  {
    name: 'Family Corner Booth',
    capacity: 6,
    location: 'Quiet corner section',
    image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
  },
  {
    name: 'The Outdoor Patio',
    capacity: 4,
    location: 'Outside under the stars',
    image: 'https://images.unsplash.com/photo-1592861956120-e524fc739696?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
  },
  {
    name: 'Private Dining Room',
    capacity: 8,
    location: 'Secluded room for events',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
  },
  {
    name: 'Bar Seating',
    capacity: 2,
    location: 'At the main bar counter',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
  },
  {
    name: 'Chef\'s Table',
    capacity: 4,
    location: 'Right next to the open kitchen',
    image: 'https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
  },
  {
    name: 'Central Lobby Table',
    capacity: 4,
    location: 'Main dining area',
    image: 'https://images.unsplash.com/photo-1551632436-cbf8dd35adfa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
  },
  {
    name: 'Garden Side Table',
    capacity: 2,
    location: 'Next to the indoor garden',
    image: 'https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    isAvailable: true,
  }
];

const importData = async () => {
  try {
    await Table.deleteMany();

    await Table.insertMany(tables);

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    await Table.deleteMany();

    console.log('Data Destroyed!');
    process.exit();
  } catch (error) {
    console.error(`${error}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else {
  importData();
}
