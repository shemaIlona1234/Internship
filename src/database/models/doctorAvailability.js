import { DataTypes, Model } from "sequelize";
import sequelize from "../../config/db.js";

class DoctorAvailability extends Model {}

DoctorAvailability.init({
    id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        allowNull: false,
        primaryKey: true
    },
    doctorId: {
        type: DataTypes.UUID,
        allowNull: false,
        references: {
            model: 'users',
            key: 'id'
        }
    },
    dayOfWeek: {
        type: DataTypes.ENUM('monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'),
        allowNull: false
    },
    startTime: {
        type: DataTypes.TIME,
        allowNull: false
    },
    endTime: {
        type: DataTypes.TIME,
        allowNull: false
    },
    isAvailable: {
        type: DataTypes.BOOLEAN,
        defaultValue: true,
        allowNull: false
    },
    maxAppointments: {
        type: DataTypes.INTEGER,
        defaultValue: 10,
        allowNull: false
    },
    location: {
        type: DataTypes.STRING,
        allowNull: true
    },
    consultationType: {
        type: DataTypes.ENUM('in-person', 'telemedicine', 'both'),
        defaultValue: 'both',
        allowNull: false
    }
}, {
    sequelize,
    modelName: 'DoctorAvailability',
    tableName: 'doctor_availabilities',
    timestamps: true
});

export default DoctorAvailability;