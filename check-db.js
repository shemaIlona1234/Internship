import sequelize from "./src/config/db.js";
import User from "./src/database/models/users.js";

const checkDatabase = async () => {
    try {
        console.log("🔍 Checking database connection...");
        await sequelize.authenticate();
        console.log("✅ Database connected successfully!");

        console.log("\n📊 Checking Users table...");
        const users = await User.findAll({
            attributes: { exclude: ['password'] },
            limit: 10
        });

        console.log(`\n👥 Found ${users.length} users in the database:`);
        users.forEach((user, index) => {
            console.log(`\n--- User ${index + 1} ---`);
            console.log(`ID: ${user.id}`);
            console.log(`Name: ${user.fullName}`);
            console.log(`Email: ${user.email}`);
            console.log(`Phone: ${user.phoneNumber}`);
            console.log(`Role: ${user.role}`);
            console.log(`Status: ${user.status}`);
            console.log(`Gender: ${user.gender}`);
            console.log(`Location: ${user.location}`);
            console.log(`Created: ${user.createdAt}`);
        });

        process.exit(0);
    } catch (error) {
        console.error("❌ Database check failed:", error.message);
        process.exit(1);
    }
};

checkDatabase();