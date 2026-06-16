export interface Car {
  id: number;
  car_name: string;
  car_model: string | null;
  model_year: number | null;
  color: string | null;
  plate_number: string;
  body_type: string | null;
  fuel_type: string | null;
  transmission: string | null;
  engine_cc: number | null;
  seats: number;
  daily_rental_price: number;
  weekly_rental_price: number | null;
  monthly_rental_price: number | null;
  current_km: number;
  status: 'available' | 'rented' | 'maintenance' | string;
  image_url: string | null;
  notes: string | null;
  created_at?: Date;
  updated_at?: Date;
}

export interface ContactMessage {
  name: string;
  phone: string;
  message: string;
}
