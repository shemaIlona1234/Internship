import DoctorAvailability from "../models/doctorAvailability.js";

export const seedDoctorAvailabilities = async () => {
    const availabilities = [
        {
            id: 'cccccccc-cccc-cccc-cccc-cccccccccccc',
            doctorId: '33333333-3333-3333-3333-333333333333',
            dayOfWeek: 'monday',
            startTime: '09:00:00',
            endTime: '17:00:00',
            isAvailable: true,
            maxAppointments: 8,
            location: 'Main Clinic',
            consultationType: 'both'
        },
        {
            id: 'dddddddd-dddd-dddd-dddd-dddddddddddd',
            doctorId: '33333333-3333-3333-3333-333333333333',
            dayOfWeek: 'tuesday',
            startTime: '09:00:00',
            endTime: '17:00:00',
            isAvailable: true,
            maxAppointments: 8,
            location: 'Main Clinic',
            consultationType: 'both'
        }
    ];

    await DoctorAvailability.bulkCreate(availabilities);
    console.log("Doctor availabilities seeded successfully!");
};