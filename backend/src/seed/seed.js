// Simple seed to create an admin user
require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');

const uri = process.env.MONGO_URI;
if (!uri) { console.error('MONGO_URI required'); process.exit(1); }

async function run(){
  await mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
  const email = 'admin@example.com';
  const exists = await User.findOne({ email });
  if (exists) { console.log('Admin already exists'); process.exit(0); }
  const hashed = await bcrypt.hash('adminpass', 10);
  const u = await User.create({ name: 'Admin', email, password: hashed, role: 'admin' });
  console.log('Admin created:', u.email);
  process.exit(0);
}

run().catch(e => { console.error(e); process.exit(1); });
