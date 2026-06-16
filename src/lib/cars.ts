import { query } from './db';
import { Car } from '@/types';

function getErrorMessage(error: unknown) {
  return error instanceof Error ? error.message : 'Unknown database error';
}

// Fallback seed data in case database is offline or not yet initialized
export const SAMPLE_CARS: Car[] = [
  {
    id: 1,
    car_name: 'Nissan Sunny',
    car_model: 'Comfort',
    model_year: 2023,
    color: 'Blue',
    plate_number: 'س ص ن 2023',
    body_type: 'Sedan',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    engine_cc: 1500,
    seats: 5,
    daily_rental_price: 1200,
    weekly_rental_price: 7500,
    monthly_rental_price: 28000,
    current_km: 25000,
    status: 'available',
    image_url: '/uploads/cars/main/nissan-sunny-comfort-2023-blue.webp',
    notes: 'سيارة اقتصادية مريحة ومناسبة للمشاوير اليومية والتأجير الشهري',
  },
  {
    id: 2,
    car_name: 'Toyota Corolla',
    car_model: 'Smart',
    model_year: 2023,
    color: 'Silver',
    plate_number: 'ن ج م 9214',
    body_type: 'Sedan',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    engine_cc: 1600,
    seats: 5,
    daily_rental_price: 1800,
    weekly_rental_price: 11500,
    monthly_rental_price: 42000,
    current_km: 22000,
    status: 'available',
    image_url: '/uploads/cars/main/toyota-corolla-smart-2023-silver.webp',
    notes: 'سيارة مريحة وموثوقة مناسبة للعائلات والسفر',
  },
  {
    id: 3,
    car_name: 'Hyundai Elantra',
    car_model: 'CN7',
    model_year: 2022,
    color: 'Black',
    plate_number: 'ط م ب 7731',
    body_type: 'Sedan',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    engine_cc: 1600,
    seats: 5,
    daily_rental_price: 1700,
    weekly_rental_price: 11000,
    monthly_rental_price: 40000,
    current_km: 31000,
    status: 'rented',
    image_url: '/uploads/cars/main/hyundai-elantra-cn7-2022-black.webp',
    notes: 'سيارة سيدان عصرية بتصميم مميز',
  },
  {
    id: 4,
    car_name: 'Kia Cerato',
    car_model: 'Highline',
    model_year: 2021,
    color: 'Red',
    plate_number: 'م د ق 6684',
    body_type: 'Sedan',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    engine_cc: 1600,
    seats: 5,
    daily_rental_price: 1600,
    weekly_rental_price: 10000,
    monthly_rental_price: 37000,
    current_km: 45000,
    status: 'available',
    image_url: '/uploads/cars/main/kia-cerato-highline-2021-red.webp',
    notes: 'سيارة عملية ومناسبة للاستخدام اليومي',
  },
  {
    id: 5,
    car_name: 'MG ZS',
    car_model: 'Luxury',
    model_year: 2023,
    color: 'Blue',
    plate_number: 'ب ن س 3427',
    body_type: 'SUV',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    engine_cc: 1500,
    seats: 5,
    daily_rental_price: 1900,
    weekly_rental_price: 12500,
    monthly_rental_price: 46000,
    current_km: 27000,
    status: 'available',
    image_url: '/uploads/cars/main/mg-zs-luxury-2023-blue.webp',
    notes: 'سيارة SUV مناسبة للعائلات والسفر',
  },
  {
    id: 6,
    car_name: 'Chery Tiggo 7 Pro',
    car_model: 'Comfort',
    model_year: 2024,
    color: 'Black',
    plate_number: 'ه ك ل 8195',
    body_type: 'SUV',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    engine_cc: 1500,
    seats: 5,
    daily_rental_price: 2300,
    weekly_rental_price: 15000,
    monthly_rental_price: 55000,
    current_km: 14000,
    status: 'maintenance',
    image_url: '/uploads/cars/main/chery-tiggo7-pro-comfort-2024-black.webp',
    notes: 'سيارة SUV مميزة لكنها غير متاحة حالياً',
  },
  {
    id: 7,
    car_name: 'Chevrolet Optra',
    car_model: 'Full Option',
    model_year: 2022,
    color: 'Gray',
    plate_number: 'ج ل ف 5562',
    body_type: 'Sedan',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    engine_cc: 1500,
    seats: 5,
    daily_rental_price: 1300,
    weekly_rental_price: 8200,
    monthly_rental_price: 30000,
    current_km: 39000,
    status: 'available',
    image_url: '/uploads/cars/main/chevrolet-optra-full-option-2022-gray.webp',
    notes: 'سيارة اقتصادية وعملية للتأجير اليومي',
  },
  {
    id: 8,
    car_name: 'Renault Logan',
    car_model: 'Automatic',
    model_year: 2021,
    color: 'White',
    plate_number: 'ر و ن 7041',
    body_type: 'Sedan',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    engine_cc: 1600,
    seats: 5,
    daily_rental_price: 1100,
    weekly_rental_price: 7000,
    monthly_rental_price: 26000,
    current_km: 52000,
    status: 'available',
    image_url: '/uploads/cars/main/renault-logan-automatic-2021-white.webp',
    notes: 'سيارة اقتصادية مناسبة للتنقل داخل المدينة',
  },
  {
    id: 9,
    car_name: 'Jetour X70',
    car_model: 'Comfort',
    model_year: 2024,
    color: 'White',
    plate_number: 'ج ت ر 2470',
    body_type: 'SUV',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    engine_cc: 1500,
    seats: 7,
    daily_rental_price: 2600,
    weekly_rental_price: 17000,
    monthly_rental_price: 62000,
    current_km: 9000,
    status: 'available',
    image_url: '/uploads/cars/main/jetour-x70-comfort-2024-white.webp',
    notes: 'سيارة SUV واسعة مناسبة للعائلات والسفر لمسافات طويلة',
  },
  {
    id: 10,
    car_name: 'Haval H6',
    car_model: 'Premium',
    model_year: 2023,
    color: 'White',
    plate_number: 'هـ ف ل 6123',
    body_type: 'SUV',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    engine_cc: 1500,
    seats: 5,
    daily_rental_price: 2500,
    weekly_rental_price: 16500,
    monthly_rental_price: 60000,
    current_km: 18000,
    status: 'available',
    image_url: '/uploads/cars/main/haval-h6-premium-2023-white.webp',
    notes: 'سيارة SUV مريحة بتجهيزات حديثة وثبات ممتاز على الطريق',
  },
  {
    id: 11,
    car_name: 'Changan CS35 Plus',
    car_model: 'Elite',
    model_year: 2023,
    color: 'Silver',
    plate_number: 'ش ن ج 3535',
    body_type: 'SUV',
    fuel_type: 'Petrol',
    transmission: 'Automatic',
    engine_cc: 1400,
    seats: 5,
    daily_rental_price: 2200,
    weekly_rental_price: 14500,
    monthly_rental_price: 52000,
    current_km: 21000,
    status: 'rented',
    image_url: '/uploads/cars/main/changan-cs35-plus-elite-2023-silver.webp',
    notes: 'سيارة كروس أوفر عملية ومناسبة للتنقل اليومي والعائلي',
  },
  {
    id: 12,
    car_name: 'BYD F3',
    car_model: 'GLX',
    model_year: 2022,
    color: 'Gray',
    plate_number: 'ب ي د 3302',
    body_type: 'Sedan',
    fuel_type: 'Petrol',
    transmission: 'Manual',
    engine_cc: 1500,
    seats: 5,
    daily_rental_price: 1200,
    weekly_rental_price: 7600,
    monthly_rental_price: 28500,
    current_km: 36000,
    status: 'available',
    image_url: '/uploads/cars/main/byd-f3-glx-2022-gray.webp',
    notes: 'سيارة اقتصادية مناسبة للمشاوير اليومية بتكلفة تأجير مناسبة',
  },
];

// Fetch all available cars
export async function getAvailableCars(): Promise<Car[]> {
  try {
    const cars = await query<Car>(
      "SELECT id, car_name, car_model, model_year, color, body_type, fuel_type, transmission, engine_cc, seats, daily_rental_price, weekly_rental_price, monthly_rental_price, status, image_url, notes FROM cars WHERE status = 'available' ORDER BY daily_rental_price DESC"
    );
    return cars.map(car => ({
      ...car,
      daily_rental_price: Number(car.daily_rental_price),
      weekly_rental_price: car.weekly_rental_price ? Number(car.weekly_rental_price) : null,
      monthly_rental_price: car.monthly_rental_price ? Number(car.monthly_rental_price) : null,
    }));
  } catch (error) {
    console.warn(`PostgreSQL unavailable, using fallback available car data (${getErrorMessage(error)}).`);
    return SAMPLE_CARS.filter(c => c.status === 'available');
  }
}

// Fetch all cars for the public catalog filters
export async function getAllCars(): Promise<Car[]> {
  try {
    const cars = await query<Car>(
      "SELECT id, car_name, car_model, model_year, color, body_type, fuel_type, transmission, engine_cc, seats, daily_rental_price, weekly_rental_price, monthly_rental_price, status, image_url, notes FROM cars ORDER BY status ASC, daily_rental_price ASC"
    );
    return cars.map(car => ({
      ...car,
      daily_rental_price: Number(car.daily_rental_price),
      weekly_rental_price: car.weekly_rental_price ? Number(car.weekly_rental_price) : null,
      monthly_rental_price: car.monthly_rental_price ? Number(car.monthly_rental_price) : null,
    }));
  } catch (error) {
    console.warn(`PostgreSQL unavailable, using fallback catalog car data (${getErrorMessage(error)}).`);
    return SAMPLE_CARS;
  }
}

// Fetch featured available cars (e.g. limit 3 for homepage)
export async function getFeaturedCars(): Promise<Car[]> {
  try {
    const cars = await query<Car>(
      "SELECT id, car_name, car_model, model_year, color, body_type, fuel_type, transmission, engine_cc, seats, daily_rental_price, weekly_rental_price, monthly_rental_price, status, image_url, notes FROM cars WHERE status = 'available' ORDER BY daily_rental_price DESC LIMIT 3"
    );
    return cars.map(car => ({
      ...car,
      daily_rental_price: Number(car.daily_rental_price),
      weekly_rental_price: car.weekly_rental_price ? Number(car.weekly_rental_price) : null,
      monthly_rental_price: car.monthly_rental_price ? Number(car.monthly_rental_price) : null,
    }));
  } catch (error) {
    console.warn(`PostgreSQL unavailable, using fallback featured car data (${getErrorMessage(error)}).`);
    return SAMPLE_CARS.filter(c => c.status === 'available').slice(0, 3);
  }
}

// Fetch all cars for the animated hero showcase, including rented and maintenance cars
export async function getShowcaseCars(): Promise<Car[]> {
  try {
    const cars = await query<Car>(
      "SELECT id, car_name, car_model, model_year, color, body_type, fuel_type, transmission, engine_cc, seats, daily_rental_price, weekly_rental_price, monthly_rental_price, status, image_url, notes FROM cars ORDER BY id ASC"
    );
    return cars.map(car => ({
      ...car,
      daily_rental_price: Number(car.daily_rental_price),
      weekly_rental_price: car.weekly_rental_price ? Number(car.weekly_rental_price) : null,
      monthly_rental_price: car.monthly_rental_price ? Number(car.monthly_rental_price) : null,
    }));
  } catch (error) {
    console.warn(`PostgreSQL unavailable, using fallback showcase car data (${getErrorMessage(error)}).`);
    return SAMPLE_CARS;
  }
}

// Fetch single car details by ID
export async function getCarById(id: number): Promise<Car | null> {
  try {
    const cars = await query<Car>(
      "SELECT id, car_name, car_model, model_year, color, body_type, fuel_type, transmission, engine_cc, seats, daily_rental_price, weekly_rental_price, monthly_rental_price, status, image_url, notes FROM cars WHERE id = $1",
      [id]
    );
    if (cars.length === 0) return null;
    const car = cars[0];
    return {
      ...car,
      daily_rental_price: Number(car.daily_rental_price),
      weekly_rental_price: car.weekly_rental_price ? Number(car.weekly_rental_price) : null,
      monthly_rental_price: car.monthly_rental_price ? Number(car.monthly_rental_price) : null,
    };
  } catch (error) {
    console.warn(`PostgreSQL unavailable, fetching fallback car with ID ${id} (${getErrorMessage(error)}).`);
    const car = SAMPLE_CARS.find(c => c.id === id);
    return car || null;
  }
}
