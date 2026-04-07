import sequelize from "./src/config/db.js";
import DoctorAvailability from "./src/database/models/doctorAvailability.js";

const checkDoctors = async () => {
    try {
        console.log("🔍 Checking database connection...");
        await sequelize.authenticate();
        console.log("✅ Database connected successfully!");

        console.log("\n👨‍⚕️ Checking Doctor Availability table...");
        const availabilities = await DoctorAvailability.findAll({
            limit: 10
        });

        console.log(`\n📅 Found ${availabilities.length} doctor availability records in the database:`);
        availabilities.forEach((availability, index) => {
            console.log(`\n--- Availability ${index + 1} ---`);
            console.log(`ID: ${availability.id}`);
            console.log(`Doctor ID: ${availability.doctorId}`);
            console.log(`Day: ${availability.dayOfWeek}`);
            console.log(`Start Time: ${availability.startTime}`);
            console.log(`End Time: ${availability.endTime}`);
            console.log(`Available: ${availability.isAvailable}`);
            console.log(`Max Appointments: ${availability.maxAppointments}`);
            console.log(`Location: ${availability.location}`);
            console.log(`Consultation Type: ${availability.consultationType}`);
        });

        process.exit(0);
    } catch (error) {
        console.error("❌ Database check failed:", error.message);
        process.exit(1);
    }
};

checkDoctors();