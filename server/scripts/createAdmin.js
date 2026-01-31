const mongoose = require('mongoose');
const User = require('../src/models/user.model');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const createAdmin = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const adminEmail = process.argv[2] || 'admin@example.com';
        const adminPassword = process.argv[3] || 'admin123';

        let admin = await User.findOne({ email: adminEmail });

        if (admin) {
            console.log('Admin user already exists');
            admin.role = 'Admin';
            if (process.argv[3]) { // Only update password if explicitly provided
                const salt = await bcrypt.genSalt(10);
                admin.password = await bcrypt.hash(adminPassword, salt);
            }
            await admin.save();
            console.log('Admin user updated');
        } else {
            const salt = await bcrypt.genSalt(10);
            const hashedPassword = await bcrypt.hash(adminPassword, salt);

            admin = new User({
                email: adminEmail,
                password: hashedPassword,
                role: 'Admin'
            });

            await admin.save();
            console.log('Admin user created successfully');
        }

        process.exit(0);
    } catch (error) {
        console.error('Error creating admin:', error);
        process.exit(1);
    }
};

createAdmin();
