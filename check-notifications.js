import sequelize from "./src/config/db.js";
import Notification from "./src/database/models/notifications.js";

const checkNotifications = async () => {
    try {
        console.log("🔍 Checking database connection...");
        await sequelize.authenticate();
        console.log("✅ Database connected successfully!");

        console.log("\n🔔 Checking Notifications table...");
        const notifications = await Notification.findAll({
            limit: 10
        });

        console.log(`\n📨 Found ${notifications.length} notifications in the database:`);
        notifications.forEach((notification, index) => {
            console.log(`\n--- Notification ${index + 1} ---`);
            console.log(`ID: ${notification.id}`);
            console.log(`User ID: ${notification.userId}`);
            console.log(`Title: ${notification.title}`);
            console.log(`Message: ${notification.message}`);
            console.log(`Type: ${notification.type}`);
            console.log(`Read: ${notification.isRead}`);
            console.log(`Priority: ${notification.priority}`);
            console.log(`Created: ${notification.createdAt}`);
        });

        process.exit(0);
    } catch (error) {
        console.error("❌ Database check failed:", error.message);
        process.exit(1);
    }
};

checkNotifications();