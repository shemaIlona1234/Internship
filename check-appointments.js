import sequelize from "./src/config/db.js";
import Appointment from "./src/database/models/appointments.js";

const checkAppointments = async () => {
    try {
        console.log("🔍 Checking database connection...");
        await sequelize.authenticate();
        console.log("✅ Database connected successfully!");

        console.log("\n📅 Checking Appointments table...");
        const appointments = await Appointment.findAll({
            limit: 10
        });

        console.log(`\n📋 Found ${appointments.length} appointments in the database:`);
        appointments.forEach((appointment, index) => {
            console.log(`\n--- Appointment ${index + 1} ---`);
            console.log(`ID: ${appointment.id}`);
            console.log(`Patient ID: ${appointment.patientId}`);
            console.log(`Doctor ID: ${appointment.doctorId}`);
            console.log(`Date: ${appointment.appointmentDate}`);
            console.log(`Time: ${appointment.appointmentTime}`);
            console.log(`Status: ${appointment.status}`);
            console.log(`Reason: ${appointment.reason}`);
            console.log(`Duration: ${appointment.duration} minutes`);
            console.log(`Type: ${appointment.consultationType}`);
        });

        process.exit(0);
    } catch (error) {
        console.error("❌ Database check failed:", error.message);
        process.exit(1);
    }
};

checkAppointments();