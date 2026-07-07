export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  patientsTreated: number;
  avgConsultationTime: number; // in minutes
  status: "Available" | "In Consultation" | "On Leave";
  rating: number;
  image?: string;
  phone?: string;
  email?: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: "Male" | "Female" | "Other";
  admissionDate: string;
  condition: string;
  status: "Admitted" | "Discharged" | "Outpatient";
  department: string;
  bedNumber?: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  doctorName: string;
  department: string;
  time: string; // e.g. "09:00 AM" or ISO string
  date: string; // YYYY-MM-DD
  status: "Scheduled" | "Completed" | "No Show";
  type: "In-person" | "Video Consultation";
}

export interface RevenueData {
  id?: string;
  period: string; // e.g. "Jan", "Mon", "2026-07-01"
  revenue: number;
  expense: number;
  profit: number;
}

export interface DepartmentMetric {
  department: string;
  patientCount: number;
  bedCount: number;
  occupiedBeds: number;
  doctorsCount: number;
}

export interface NotificationAlert {
  id: string;
  type: "emergency" | "bed" | "load" | "info";
  message: string;
  timestamp: string; // ISO string
  read: boolean;
}

export interface AIInsights {
  predictedPatientLoad: Array<{ day: string; load: number }>;
  staffingRequirements: Array<{ department: string; current: number; recommended: number; reason: string }>;
  anomalyDetection: { isAnomaly: boolean; severity: "low" | "medium" | "high"; description: string };
  efficiencyRecommendations: string[];
  executiveSummary: string;
}

export interface DashboardStats {
  totalPatients: number;
  todayAppointments: number;
  availableBeds: number;
  occupiedBeds: number;
  totalBeds: number;
  revenue: number;
  emergencyCases: number;
  activeDoctors: number;
}
