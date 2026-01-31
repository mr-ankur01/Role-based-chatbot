const mongoose = require('mongoose');
require('dotenv').config();

const fixIndexes = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log('Connected to MongoDB');

        const collection = mongoose.connection.collection('users');
        const indexes = await collection.indexes();
        console.log('Current Indexes:', indexes);

        const usernameIndex = indexes.find(idx => idx.name === 'username_1' || (idx.key && idx.key.username));

        if (usernameIndex) {
            console.log('Found username index:', usernameIndex.name);
            await collection.dropIndex(usernameIndex.name);
            console.log('Dropped username index successfully');
        } else {
            console.log('Username index not found');
        }

        process.exit(0);
    } catch (error) {
        console.error('Error fixing indexes:', error);
        process.exit(1);
    }
};

fixIndexes();
