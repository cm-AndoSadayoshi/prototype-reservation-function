export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  duration: number;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  specialty: string;
  imageUrl?: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
}

export interface ReservationData {
  date: string;
  time: string;
  menu: MenuItem | null;
  staff: Staff | null;
}

export interface AppError {
  code: string;
  message: string;
  details?: unknown;
}
