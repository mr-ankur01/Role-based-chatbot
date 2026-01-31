const mongoose = require('mongoose');
const app = require('./app');
const config = require('./config/config');

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/ai-chatbot';

mongoose.connect(mongoUri)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(config.port, () => {
            console.log(`Server running on port ${config.port} in ${config.env} mode`);
        });
    })
    .catch((err) => {
        console.error('MongoDB connection error:', err);
    });
