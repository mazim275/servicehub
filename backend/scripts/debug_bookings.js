
import mongoose from "mongoose";
import dotenv from "dotenv";
import Booking from "../models/booking.js";
import User from "../models/user.js";

dotenv.config();

const checkBookings = async () => {
    try {
        await mongoose.connect(process.env.MONGOURL);
        console.log("Connected to DB");

        const bookings = await Booking.find().sort({ createdAt: -1 }).limit(5);

        if (bookings.length === 0) {
            console.log("⚠️ NO BOOKINGS FOUND IN DATABASE");
        } else {
            console.log(`✅ Found ${bookings.length} recent bookings:`);
            for (const b of bookings) {
                const provider = await User.findById(b.provider);
                console.log(`-----------------------------------`);
                console.log(`Booking ID: ${b._id}`);
                console.log(`Service ID: ${b.service}`);
                console.log(`User ID: ${b.user}`);
                console.log(`Provider ID (in Booking): ${b.provider}`);
                console.log(`Provider Name (Fetched): ${provider ? provider.name : "UNKNOWN/NOT FOUND"}`);
                console.log(`Provider Email (LOGIN WITH THIS): ${provider ? provider.email : "UNKNOWN"}`);
                console.log(`Status: ${b.status}`);
            }
        }

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await mongoose.disconnect();
    }
};

checkBookings();
