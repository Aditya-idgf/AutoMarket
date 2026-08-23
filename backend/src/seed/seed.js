const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Load models
const User = require('../models/User');
const Car = require('../models/Car');
const Favourite = require('../models/Favourite');

// Connect to DB
mongoose.connect(process.env.MONGODB_URI);

const importData = async () => {
  try {
    // Delete existing data
    await User.deleteMany();
    await Car.deleteMany();
    await Favourite.deleteMany();

    // 1. Create Users
    const usersData = [
      {
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'Admin@123',
        phone: '111-111-1111',
        role: 'admin'
      },
      {
        name: 'User 1',
        email: 'user1@example.com',
        password: 'User@123',
        phone: '222-222-2221',
        role: 'user'
      },
      {
        name: 'User 2',
        email: 'user2@example.com',
        password: 'User@123',
        phone: '222-222-2222',
        role: 'user'
      },
      {
        name: 'User 3',
        email: 'user3@example.com',
        password: 'User@123',
        phone: '222-222-2223',
        role: 'user'
      },
      {
        name: 'User 4',
        email: 'user4@example.com',
        password: 'User@123',
        phone: '222-222-2224',
        role: 'user'
      },
      {
        name: 'User 5',
        email: 'user5@example.com',
        password: 'User@123',
        phone: '222-222-2225',
        role: 'user'
      }
    ];

    const createdUsers = await User.create(usersData);

    const normalUsers = createdUsers.filter(u => u.role === 'user');

    // 2. Create Cars (assigned across the 5 normal users)
    const carsData = [
      {
        seller: normalUsers[0]._id, // User 1
        brand: 'Toyota',
        model: 'Camry',
        manufacturingYear: 2021,
        engineType: 'V6',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 15000,
        price: 25000,
        description: 'Excellent condition Camry with low mileage.',
        location: 'New York',
        status: 'available',
        images: ['https://imgs.search.brave.com/XWi6OTkXO_0dT8SBoAeeoP9K3rymFBDgqgFqx6fXeJk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdDMu/ZGVwb3NpdHBob3Rv/cy5jb20vMTU1MDY1/NS8xODA5Ny9pLzQ1/MC9kZXBvc2l0cGhv/dG9zXzE4MDk3MTcz/Mi1zdG9jay1waG90/by1wcml2YXRlLWNh/ci10b3lvdGEtY2Ft/cnkuanBn']
      },
      {
        seller: normalUsers[0]._id, // User 1
        brand: 'Honda',
        model: 'Civic',
        manufacturingYear: 2019,
        engineType: '4-Cylinder',
        fuelType: 'Petrol',
        transmission: 'Manual',
        mileage: 45000,
        price: 18500,
        description: 'Reliable commuter car.',
        location: 'Los Angeles',
        status: 'available',
        images: ['https://imgs.search.brave.com/T3cufJlQH2MN0CavxsdkfANoTs4VfCeUehIsqOMAtaI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAzLzAzLzU5LzI2/LzM2MF9GXzMwMzU5/MjYyMl9BUllqdWdJ/WnRLSjZQbTduMmhn/bmFVR1JJMHQ1b3RX/by5qcGc']
      },
      {
        seller: normalUsers[1]._id, // User 2
        brand: 'Ford',
        model: 'Mustang',
        manufacturingYear: 2022,
        engineType: 'V8',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 8000,
        price: 35000,
        description: 'Almost new Mustang GT.',
        location: 'Chicago',
        status: 'available',
        images: ['https://imgs.search.brave.com/D2SOsDapW4V2iss1bhlTQpGTR-POsqM5FiMiDKyooNY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/bXVzdGFuZ3NwZWNz/LmNvbS93cC1jb250/ZW50L3VwbG9hZHMv/MjAyMi8wOS8yMDIy/LUZvcmQtTXVzdGFu/Zy5qcGVn']
      },
      {
        seller: normalUsers[1]._id, // User 2
        brand: 'Tesla',
        model: 'Model 3',
        manufacturingYear: 2023,
        engineType: 'Electric Motor',
        fuelType: 'Electric',
        transmission: 'Automatic',
        mileage: 5000,
        price: 42000,
        description: 'Long Range AWD Model 3.',
        location: 'San Francisco',
        status: 'available',
        images: ['https://imgs.search.brave.com/j5pjMrMJtQEh1GrpQqvYfqjnL_hFf0TjeIUp8rQ_s9A/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy9h/L2FiL1Rlc2xhX01v/ZGVsXzNfKDIwMjMp/X0F1dG9mciVDMyVC/Q2hsaW5nX1VsbV9J/TUdfOTI4Mi5qcGc']
      },
      {
        seller: normalUsers[2]._id, // User 3
        brand: 'Chevrolet',
        model: 'Silverado',
        manufacturingYear: 2018,
        engineType: 'V8',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 65000,
        price: 28000,
        description: 'Work truck, well maintained.',
        location: 'Dallas',
        status: 'available',
        images: ['https://imgs.search.brave.com/MqkiDN628RiAHKtmknpA1sJedSQ2uXsgPsnM9NGRRiU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJjYXZlLmNv/bS93cC93cDQxMDc3/NjQuanBn']
      },
      {
        seller: normalUsers[2]._id, // User 3
        brand: 'BMW',
        model: '3 Series',
        manufacturingYear: 2020,
        engineType: 'I6',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 30000,
        price: 38000,
        description: 'Luxury sedan with all options.',
        location: 'Miami',
        status: 'available',
        images: ['https://imgs.search.brave.com/guog7fWvckvE0IVGpIKwY-h9za43hHAxfse4e7YMnTk/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/czMuYXV0b2Nhcmlu/ZGlhLmNvbS9sZWdh/Y3kvY2RuaS9tbXZf/aW1hZ2VzL2NvbG9y/cy8yMDI1MDcwNDEy/Mjg0N19CTVdfTTM0/MGlfQXJjdGljX1Jh/Y2VfQmx1ZV9NZXRh/bGxpY1sxXS5qcGc_/dz02NDAmcT03NSZm/bT1hdXRv']
      },
      {
        seller: normalUsers[2]._id, // User 3
        brand: 'Audi',
        model: 'Q5',
        manufacturingYear: 2021,
        engineType: '4-Cylinder Turbo',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 22000,
        price: 41000,
        description: 'Premium compact SUV.',
        location: 'Seattle',
        status: 'sold',
        images: ['https://imgs.search.brave.com/UJRg_nrvihxLXK2gD7qLF7GxduO7SUeDg9wHm_tXTkI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jb250/ZW50LmNhcmxlbG8u/Y29tL21lZGlhL21v/ZGVscy81NDIvaW50/ZXJpb3IvYXVkaS1x/NS0xLndlYnA']
      },
      {
        seller: normalUsers[3]._id, // User 4
        brand: 'Toyota',
        model: 'RAV4',
        manufacturingYear: 2017,
        engineType: '4-Cylinder',
        fuelType: 'Hybrid',
        transmission: 'Automatic',
        mileage: 55000,
        price: 22000,
        description: 'Great fuel economy family SUV.',
        location: 'Denver',
        status: 'available',
        images: ['https://imgs.search.brave.com/GAOaM5cupLPTYCgAZWifHAJnntT0FRCfFykjni7KLNw/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy81/LzViLzIwMjFfVG95/b3RhX1JBVjRfUEhW/LmpwZw']
      },
      {
        seller: normalUsers[3]._id, // User 4
        brand: 'Nissan',
        model: 'Altima',
        manufacturingYear: 2016,
        engineType: '4-Cylinder',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 85000,
        price: 12000,
        description: 'Affordable daily driver.',
        location: 'Phoenix',
        status: 'available',
        images: ['https://imgs.search.brave.com/uYrhojMt-ezk_PJSORlSm5BGDu2140PciATZydTVqLY/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/bmlzc2FuLmNhL2Nv/bnRlbnQvZGFtL05p/c3Nhbi9DYW5hZGEv/VmVoaWNsZXMvZGlz/Y29udGludWVkL2Fs/dGltYS9sYW5kaW5n/cGFnZS9wZmEvbmlz/c2FuLWFsdGltYS1t/aWQtc2l6ZS1zZWRh/bi1leHRlcmlvci12/Mi1ELmpwZw']
      },
      {
        seller: normalUsers[4]._id, // User 5
        brand: 'Mercedes-Benz',
        model: 'C-Class',
        manufacturingYear: 2022,
        engineType: '4-Cylinder Turbo',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 12000,
        price: 45000,
        description: 'Immaculate luxury car.',
        location: 'Boston',
        status: 'available',
        images: ['https://cdn-s3.autocarindia.com/legacy/cdni/Galleries/20210224105345_Mercedes_Benz_C_Class_2022_front_1.jpg']
      },
      {
        seller: normalUsers[4]._id, // User 5
        brand: 'Volkswagen',
        model: 'Golf',
        manufacturingYear: 2015,
        engineType: '4-Cylinder Turbo',
        fuelType: 'Diesel',
        transmission: 'Manual',
        mileage: 110000,
        price: 10000,
        description: 'Fun hatchback with great MPG.',
        location: 'Austin',
        status: 'available',
        images: ['https://imgs.search.brave.com/L42b5k1M3XWoDaOZDfBgEnIGhOjVIVVX8HV0hMK_-P8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjE1/MDI1OTAzNC9waG90/by9ncmVlbi1jYXIt/dm9sa3N3YWdlbi1n/b2xmLWd0aS1vbi10/aGUtc3RyZWV0Lmpw/Zz9zPTYxMng2MTIm/dz0wJms9MjAmYz1l/aXVpS3NMUTREMWJ6/R1dCN3oza0tLWVZL/ZUtva3VPN1lLMFNO/Q0ZoNEtrPQ']
      },
      {
        seller: normalUsers[4]._id, // User 5
        brand: 'Subaru',
        model: 'Outback',
        manufacturingYear: 2019,
        engineType: 'Flat-4',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 48000,
        price: 24000,
        description: 'AWD wagon perfect for outdoors.',
        location: 'Portland',
        status: 'available',
        images: ['https://imgs.search.brave.com/3CRM2NwmpP98Hc0N_6V_150PyQOBAYfALTVxEPz_vmE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMjIy/MDAwOTU1NC9waG90/by9ibHVlLXN1YmFy/dS1vdXRiYWNrLWlu/LXRoZS1kZXNlcnQu/anBnP3M9NjEyeDYx/MiZ3PTAmaz0yMCZj/PXkyNXRTR1RBTF9M/cG1NUi1BQ05sYWhk/SFdKVnJZVGZueERC/ZHBleTlXVHc9']
      },
      {
        seller: normalUsers[0]._id, // User 1
        brand: 'Jeep',
        model: 'Wrangler',
        manufacturingYear: 2020,
        engineType: 'V6',
        fuelType: 'Petrol',
        transmission: 'Manual',
        mileage: 25000,
        price: 32000,
        description: 'Off-road ready.',
        location: 'Las Vegas',
        status: 'available',
        images: ['https://imgs.search.brave.com/z0LPvkGTvJBY9b1xokOSjwZ7N2FElIKTK9LfMTQcE-8/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA0LzM2LzYwLzcz/LzM2MF9GXzQzNjYw/NzM5OV92VEljOWpC/cDVzZG9JNWtoQ3lH/aE1hcWJYOEpYVU1B/Ry5qcGc']
      },
      {
        seller: normalUsers[1]._id, // User 2
        brand: 'Porsche',
        model: '911',
        manufacturingYear: 2018,
        engineType: 'Flat-6 Twin-Turbo',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 18000,
        price: 95000,
        description: 'Incredible sports car, weekend driven only.',
        location: 'San Diego',
        status: 'available',
        images: ['https://imgs.search.brave.com/be0B_nHAD0xWjpiLUjtnghVLf4w-JdiFe3j1h5LQAoc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9jZG4t/czMuYXV0b2Nhcmlu/ZGlhLmNvbS9sZWdh/Y3kvY2RuaS9tbXZf/aW1hZ2VzL2NvbG9y/cy8yMDI1MDQyMzA0/MjY1M19Qb3JzY2hl/XzkxMV9Qcm92ZW5j/ZV85ZTkxYWNbMV0u/anBnP3c9NzI4JnE9/NzU']
      },
      {
        seller: normalUsers[2]._id, // User 3
        brand: 'Hyundai',
        model: 'Elantra',
        manufacturingYear: 2021,
        engineType: '4-Cylinder',
        fuelType: 'Petrol',
        transmission: 'Automatic',
        mileage: 20000,
        price: 18000,
        description: 'Clean title, fresh oil change.',
        location: 'Atlanta',
        status: 'sold',
        images: ['https://imgs.search.brave.com/g4gxsWAdeTUGjj_D2Ptc3F8g2xZ3vGlOtzP-RLYqVuU/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly93d3cu/aHl1bmRhaS5jb20v/Y29udGVudC9kYW0v/aHl1bmRhaS93dy9l/bi9pbWFnZXMvZmlu/ZC1hLWNhci9waXAv/Y2Fycy9lbGFudHJh/LWNuNy8yMDIzL2hp/Z2hsaWdodHMvZ2Fs/bGVyeS9lbGFudHJh/LWhpZ2hsaWdodHMt/Z2FsbGVyeS1oaWdo/bGlnaHQtMDEtbW8u/anBn']
      }
    ];

    const createdCars = await Car.create(carsData);

    const availableCars = createdCars.filter(c => c.status === 'available');

    // 3. Create Favourites
    if (availableCars.length > 5) {
      const favouritesData = [
        { user: normalUsers[3]._id, car: availableCars[0]._id }, // User 4 favouriting User 1's car
        { user: normalUsers[3]._id, car: availableCars[1]._id },
        { user: normalUsers[4]._id, car: availableCars[2]._id },
        { user: normalUsers[0]._id, car: availableCars[3]._id }, // User 1 favouriting User 2's car
        { user: normalUsers[0]._id, car: availableCars[4]._id },
      ];
      await Favourite.create(favouritesData);
    }

    console.log(`
Database seeded successfully!
----------------------------------
Users created: ${normalUsers.length}
Admin created: 1
Cars created:  ${createdCars.length}

Admin account:
email: admin@example.com

Normal accounts (capable of both buying and selling):
email: user1@example.com (User 1)
email: user2@example.com (User 2)
email: user3@example.com (User 3)
email: user4@example.com (User 4)
email: user5@example.com (User 5)

Password for all: User@123 (Admin is Admin@123)
----------------------------------
Seed completed successfully.
    `);
    process.exit();
  } catch (error) {
    console.error('Error with data import:', error);
    process.exit(1);
  }
};

importData();
