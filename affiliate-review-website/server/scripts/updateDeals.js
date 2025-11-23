const mongoose = require('mongoose');
const dotenv = require('dotenv');
const colors = require('colors');
const Deal = require('../models/Deal');
const connectDB = require('../config/db');

// Load env vars
dotenv.config({ path: '../.env' }); // Adjust path if running from root or scripts folder

const updateDeals = async () => {
    try {
        await connectDB();

        console.log('Checking for expired deals...'.cyan);

        const result = await Deal.updateMany(
            {
                active: true,
                endDate: { $lt: Date.now() }
            },
            {
                active: false
            }
        );

        console.log(`Deactivated ${result.modifiedCount} expired deals.`.green.inverse);

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

updateDeals();
