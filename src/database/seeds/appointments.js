import Appointment from "../models/appointments.js";

export const seedAppointments = async () => {
    const appointments = [
        {
            id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
            patientId: '11111111-1111-1111-1111-111111111111',
            doctorId: '33333333-3333-3333-3333-333333333333',
            appointmentDate: new Date('2024-12-20'),
            appointmentTime: '10:00:00',
            status: 'scheduled',
            reason: 'Regular checkup',
            notes: 'Patient reports mild headache',
            duration: 30,
            consultationType: 'in-person'
        },
        {
            id: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb',
            patientId: '22222222-2222-2222-2222-222222222222',
            doctorId: '33333333-3333-3333-3333-333333333333',
            appointmentDate: new Date('2024-12-21'),
            appointmentTime: '14:30:00',
            status: 'scheduled',
            reason: 'Follow-up consultation',
            notes: 'Check blood pressure medication effectiveness',
            duration: 45,
            consultationType: 'telemedicine'
        }
    ];

    await Appointment.bulkCreate(appointments);
    console.log("Appointments seeded successfully!");
};