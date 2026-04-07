import User from "../models/users.js";
import bcrypt from 'bcrypt'

export const seedUsers=async()=>{
    const hashPassword=await bcrypt.hash('defaultPassword123',10)
    const users=[
          {
            id:'11111111-1111-1111-1111-111111111111',
            fullName:'SHEMA',
            email:'shema@gmail.com',
            phoneNumber:'038373737373',
            gender:'male',
            role:'patient',
            status:'active',
            date_of_birth:'2005-02-12',
            location:'muhanga',
            emergency_contact:'02933838383',
            password:hashPassword
          },
          {
            id:'22222222-2222-2222-2222-222222222222',
            fullName:'ILONA',
            email:'ilona@gmail.com',
            phoneNumber:'038345678677373',
            gender:'female',
            role:'patient',
            status:'active',
            date_of_birth:'2006-02-12',
            location:'kigali',
            emergency_contact:'02936638383',
            password:hashPassword
          },
          {
            id:'33333333-3333-3333-3333-333333333333',
            fullName:'Dr. John Doe',
            email:'doctor@example.com',
            phoneNumber:'038500123456',
            gender:'male',
            role:'doctor',
            status:'active',
            date_of_birth:'1980-01-15',
            location:'kigali',
            emergency_contact:'02950012345',
            password:hashPassword
          }
    ]

    // Ensure users are seeded with the exact IDs we need for related tables
    for (const userData of users) {
        const existingUser = await User.findOne({
            where: { email: userData.email }
        });

        if (existingUser) {
            if (existingUser.id !== userData.id) {
                await existingUser.destroy();
                await User.create(userData);
            }
        } else {
            await User.create(userData);
        }
    }
}