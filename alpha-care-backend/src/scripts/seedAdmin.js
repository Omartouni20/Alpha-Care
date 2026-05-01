import '../config/env.js';
import { connectDB } from '../config/db.js';
import User from '../models/User.js';
import { env } from '../config/env.js';

const run = async () => {
  try {
    await connectDB();

    const existing = await User.findOne({ email: env.adminEmail.toLowerCase() });
    if (existing) {
      console.log(`[seed] Admin already exists: ${existing.email}`);
      process.exit(0);
    }

    const user = await User.create({
      email: env.adminEmail.toLowerCase(),
      password: env.adminPassword,
      role: 'admin'
    });

    console.log(`[seed] Admin created successfully: ${user.email}`);
    process.exit(0);
  } catch (error) {
    console.error('[seed] Failed to create admin', error);
    process.exit(1);
  }
};

run();
