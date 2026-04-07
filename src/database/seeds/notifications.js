import Notification from "../models/notifications.js";

export const seedNotifications = async () => {
    const notifications = [
        {
            id: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
            userId: '11111111-1111-1111-1111-111111111111',
            title: 'Appointment Reminder',
            message: 'You have an appointment scheduled for tomorrow at 10:00 AM.',
            type: 'appointment_reminder',
            isRead: false,
            priority: 'medium',
            scheduledDate: new Date('2024-12-19'),
            relatedAppointmentId: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
        },
        {
            id: 'ffffffff-ffff-ffff-ffff-ffffffffffff',
            userId: '22222222-2222-2222-2222-222222222222',
            title: 'Appointment Confirmed',
            message: 'Your appointment has been confirmed.',
            type: 'appointment_confirmed',
            isRead: false,
            priority: 'low',
            sentAt: new Date(),
            relatedAppointmentId: 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
        },
        {
            id: '99999999-9999-9999-9999-999999999999',
            userId: '33333333-3333-3333-3333-333333333333',
            title: 'System Maintenance',
            message: 'The system will undergo maintenance tonight from 11 PM to 1 AM.',
            type: 'system_notification',
            isRead: false,
            priority: 'high',
            scheduledDate: new Date('2024-12-20')
        }
    ];

    await Notification.bulkCreate(notifications);
    console.log("Notifications seeded successfully!");
};