import { 
  db, 
  collection, 
  getDocs, 
  doc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  limit 
} from "./firebase";
import { Doctor, Patient, Appointment, RevenueData, NotificationAlert, DashboardStats, AIInsights } from "../types";

// Dynamic, high-fidelity clinical and financial mock data generator
const SPECIALTIES = [
  "Cardiology", "Pediatrics", "Emergency Medicine", "Neurology", "Oncology",
  "Orthopedics", "Obstetrics & Gynecology", "Dermatology", "Gastroenterology", "Urology",
  "Pulmonology", "Nephrology", "Ophthalmology", "Endocrinology", "Psychiatry"
];

const DOCTOR_FIRSTS = ["Sarah", "Robert", "Elena", "Marcus", "Aisha", "James", "Linda", "Samuel", "David", "Grace", "Liam", "Sofia", "Amir", "Chloe", "Kenji", "Rajesh", "Yasmine", "Mateo", "Clara", "Dmitry"];
const DOCTOR_LASTS = ["Jenkins", "Chen", "Rostova", "Vance", "Rahman", "Carter", "Watson", "Lee", "Alvarez", "Goldstein", "O'Connor", "Mbatha", "Tanaka", "Patel", "Kowalski", "Dubois", "Ivanov", "Hansen", "Kim", "Rossi"];

const PATIENT_FIRSTS = ["John", "Emma", "David", "Sophia", "Michael", "Clara", "Oliver", "Grace", "William", "Amara", "Lucas", "Isabella", "James", "Mia", "Alexander", "Zoe", "Daniel", "Lily", "Ethan", "Aria", "Matthew", "Charlotte", "Joseph", "Harper", "Samuel", "Evelyn", "Benjamin", "Abigail", "Henry", "Emily"];
const PATIENT_LASTS = ["Miller", "Thompson", "Kross", "Martinez", "Chang", "Benson", "Higgins", "Lee", "Davis", "Okeke", "Smith", "Johnson", "Williams", "Brown", "Jones", "Garcia", "Rodriguez", "Wilson", "Anderson", "Taylor", "Thomas", "Moore", "Martin", "Jackson", "White", "Harris", "Sanchez", "Clark", "Ramirez", "Lewis"];

const CONDITIONS = [
  "Myocardial Infarction", "Acute Asthma", "Fractured Femur", "Migraine with Aura", "Lymphoma Session",
  "Acute Appendicitis", "Streptococcal Pharyngitis", "Congestive Heart Failure", "Severe Dehydration", "Laceration Repair",
  "Type 2 Diabetes Flare", "Chronic Kidney Disease", "Cataract Surgery Follow-up", "Clinical Depression", "COPD Exacerbation",
  "Pneumonia", "Stroke", "Rheumatoid Arthritis", "Hypertensive Crisis", "Gastroenteritis", "Herniated Disc"
];

// Helper to generate 52 highly realistic Doctors
export const INITIAL_DOCTORS: Doctor[] = (() => {
  const doctors: Doctor[] = [];
  let idCounter = 1;

  SPECIALTIES.forEach((specialty, specIdx) => {
    // Generate 3-4 doctors per specialty
    const count = specIdx < 7 ? 4 : 3;
    for (let i = 0; i < count; i++) {
      const first = DOCTOR_FIRSTS[(specIdx * 3 + i) % DOCTOR_FIRSTS.length];
      const last = DOCTOR_LASTS[(specIdx * 4 + i) % DOCTOR_LASTS.length];
      const name = `Dr. ${first} ${last}`;
      const patientsTreated = Math.floor(Math.random() * 1500) + 300;
      const avgConsultationTime = Math.floor(Math.random() * 15) + 10; // 10 to 25 mins
      const status: "Available" | "In Consultation" | "On Leave" = 
        i === 0 ? "In Consultation" : i === count - 1 && specIdx % 4 === 0 ? "On Leave" : "Available";
      const rating = parseFloat((4.2 + Math.random() * 0.8).toFixed(1));
      const email = `${first.toLowerCase()}.${last.toLowerCase()}@hospital.org`;
      const phone = `555-01${Math.floor(100 + Math.random() * 900)}`;

      doctors.push({
        id: `doc-${idCounter++}`,
        name,
        specialty,
        patientsTreated,
        avgConsultationTime,
        status,
        rating,
        email,
        phone
      });
    }
  });

  return doctors;
})();

// Helper to generate 215 highly realistic Patients
export const INITIAL_PATIENTS: Patient[] = (() => {
  const patients: Patient[] = [];
  const startDay = new Date("2026-06-01").getTime();
  const endDay = new Date("2026-07-06").getTime();

  for (let i = 1; i <= 215; i++) {
    const first = PATIENT_FIRSTS[i % PATIENT_FIRSTS.length];
    const last = PATIENT_LASTS[(i * 3) % PATIENT_LASTS.length];
    const name = `${first} ${last}`;
    const age = Math.floor(Math.random() * 85) + 2; // 2 to 87 years
    const gender: "Male" | "Female" | "Other" = i % 13 === 0 ? "Other" : i % 2 === 0 ? "Male" : "Female";
    
    // Distribute random admission date in past month
    const randTime = startDay + Math.random() * (endDay - startDay);
    const admissionDate = new Date(randTime).toISOString().split("T")[0];
    
    const condition = CONDITIONS[i % CONDITIONS.length];
    
    // Status distribution: 40% Admitted, 40% Discharged, 20% Outpatient
    const statusRand = i % 10;
    const status: "Admitted" | "Discharged" | "Outpatient" = 
      statusRand < 4 ? "Admitted" : statusRand < 8 ? "Discharged" : "Outpatient";
    
    const department = SPECIALTIES[i % SPECIALTIES.length];
    
    // ICU designation: we designate critical patients in Cardiology, Pulmonology, and Emergency as ICU beds
    let bedNumber: string | undefined = undefined;
    if (status === "Admitted") {
      const isICU = (i % 7 === 0) && ["Cardiology", "Emergency Medicine", "Pulmonology"].includes(department);
      if (isICU) {
        bedNumber = `ICU-${200 + (i % 30)}`;
      } else {
        const prefix = department.substring(0, 1).toUpperCase();
        bedNumber = `${prefix}-${100 + (i % 80)}`;
      }
    }

    patients.push({
      id: `pat-${i}`,
      name,
      age,
      gender,
      admissionDate,
      condition,
      status,
      department,
      bedNumber
    });
  }

  return patients;
})();

// Helper to generate 45 realistic Appointments
export const INITIAL_APPOINTMENTS: Appointment[] = (() => {
  const appointments: Appointment[] = [];
  const days = ["2026-07-06", "2026-07-07", "2026-07-08"];
  const hours = ["08:30 AM", "09:00 AM", "09:45 AM", "10:30 AM", "11:15 AM", "01:00 PM", "01:45 PM", "02:30 PM", "03:15 PM", "04:00 PM", "04:45 PM"];

  for (let i = 1; i <= 45; i++) {
    const patientIdx = (i * 7) % INITIAL_PATIENTS.length;
    const doctorIdx = (i * 3) % INITIAL_DOCTORS.length;
    const patient = INITIAL_PATIENTS[patientIdx];
    const doctor = INITIAL_DOCTORS[doctorIdx];

    const date = days[i % days.length];
    const time = hours[i % hours.length];
    const status: "Scheduled" | "Completed" | "No Show" = 
      date === "2026-07-06" 
        ? (i % 5 === 0 ? "No Show" : i % 3 === 0 ? "Scheduled" : "Completed")
        : "Scheduled";
    
    const type: "In-person" | "Video Consultation" = i % 4 === 0 ? "Video Consultation" : "In-person";

    appointments.push({
      id: `apt-${i}`,
      patientName: patient.name,
      doctorName: doctor.name,
      department: doctor.specialty,
      time,
      date,
      status,
      type
    });
  }

  return appointments;
})();

// Generate 12 months of high-fidelity monthly analytics
export const INITIAL_MONTHLY_REVENUE: RevenueData[] = [
  { period: "Jan", revenue: 245000, expense: 185000, profit: 60000 },
  { period: "Feb", revenue: 260000, expense: 190000, profit: 70000 },
  { period: "Mar", revenue: 295000, expense: 205000, profit: 90000 },
  { period: "Apr", revenue: 310000, expense: 215000, profit: 95000 },
  { period: "May", revenue: 325000, expense: 220000, profit: 105000 },
  { period: "Jun", revenue: 350000, expense: 230000, profit: 120000 },
  { period: "Jul", revenue: 385000, expense: 245000, profit: 140000 },
  { period: "Aug", revenue: 395000, expense: 250000, profit: 145000 },
  { period: "Sep", revenue: 375000, expense: 240000, profit: 135000 },
  { period: "Oct", revenue: 410000, expense: 265000, profit: 145000 },
  { period: "Nov", revenue: 430000, expense: 275000, profit: 155000 },
  { period: "Dec", revenue: 465000, expense: 295000, profit: 170000 }
];

export const INITIAL_DAILY_REVENUE: RevenueData[] = [
  { period: "Mon", revenue: 14500, expense: 9200, profit: 5300 },
  { period: "Tue", revenue: 16800, expense: 10100, profit: 6700 },
  { period: "Wed", revenue: 15900, expense: 9500, profit: 6400 },
  { period: "Thu", revenue: 17600, expense: 10500, profit: 7100 },
  { period: "Fri", revenue: 19200, expense: 11800, profit: 7400 },
  { period: "Sat", revenue: 11500, expense: 8100, profit: 3400 },
  { period: "Sun", revenue: 9800, expense: 7200, profit: 2600 }
];

export const INITIAL_NOTIFICATIONS: NotificationAlert[] = [
  {
    id: "alert-1",
    type: "emergency",
    message: "CRITICAL ALERT: Multi-vehicle crash on Hwy 101. 4 emergency admissions incoming in 10 mins.",
    timestamp: new Date(Date.now() - 3 * 60 * 1000).toISOString(),
    read: false
  },
  {
    id: "alert-2",
    type: "bed",
    message: "ALERT: Intensive Care Unit (ICU) beds approaching 95% capacity. Only 1 critical care bed remaining.",
    timestamp: new Date(Date.now() - 22 * 60 * 1000).toISOString(),
    read: false
  },
  {
    id: "alert-3",
    type: "load",
    message: "WARNING: High patient load in Pediatrics outpatient clinic. Avg wait time is now 35 mins.",
    timestamp: new Date(Date.now() - 1.5 * 3600 * 1000).toISOString(),
    read: false
  },
  {
    id: "alert-4",
    type: "info",
    message: "REVENUE MILESTONE: Monthly clinic billing exceeded $450,000 target. Operational surplus established.",
    timestamp: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    read: true
  }
];

// Seed Firestore with database initialization if empty
export async function seedDatabaseIfEmpty() {
  try {
    const doctorsRef = collection(db, "doctors");
    const docSnap = await getDocs(doctorsRef);
    
    if (docSnap.empty) {
      console.log("Firestore collections are empty. Seeding realistic healthcare data...");
      
      // Seed Doctors
      for (const doctor of INITIAL_DOCTORS) {
        await setDoc(doc(db, "doctors", doctor.id), doctor);
      }
      
      // Seed Patients
      for (const patient of INITIAL_PATIENTS) {
        await setDoc(doc(db, "patients", patient.id), patient);
      }
      
      // Seed Appointments
      for (const appointment of INITIAL_APPOINTMENTS) {
        await setDoc(doc(db, "appointments", appointment.id), appointment);
      }
      
      // Seed Monthly Revenue
      for (const rev of INITIAL_MONTHLY_REVENUE) {
        await setDoc(doc(db, "monthly_revenue", rev.period), rev);
      }

      // Seed Daily Revenue
      for (const rev of INITIAL_DAILY_REVENUE) {
        await setDoc(doc(db, "daily_revenue", rev.period), rev);
      }

      // Seed Notifications
      for (const alert of INITIAL_NOTIFICATIONS) {
        await setDoc(doc(db, "notifications", alert.id), alert);
      }
      
      console.log("Database successfully seeded with hospital records.");
    }
  } catch (error) {
    console.error("Error during Firestore seeding:", error);
  }
}

// Fetch all Doctors
export async function fetchDoctors(): Promise<Doctor[]> {
  try {
    const querySnapshot = await getDocs(collection(db, "doctors"));
    const doctors: Doctor[] = [];
    querySnapshot.forEach((doc) => {
      doctors.push(doc.data() as Doctor);
    });
    return doctors.length > 0 ? doctors : INITIAL_DOCTORS;
  } catch (error) {
    console.warn("Falling back to offline doctor records", error);
    return INITIAL_DOCTORS;
  }
}

// Fetch all Patients
export async function fetchPatients(): Promise<Patient[]> {
  try {
    const querySnapshot = await getDocs(collection(db, "patients"));
    const patients: Patient[] = [];
    querySnapshot.forEach((doc) => {
      patients.push(doc.data() as Patient);
    });
    return patients.length > 0 ? patients : INITIAL_PATIENTS;
  } catch (error) {
    console.warn("Falling back to offline patient records", error);
    return INITIAL_PATIENTS;
  }
}

// Fetch all Appointments
export async function fetchAppointments(): Promise<Appointment[]> {
  try {
    const querySnapshot = await getDocs(collection(db, "appointments"));
    const appointments: Appointment[] = [];
    querySnapshot.forEach((doc) => {
      appointments.push(doc.data() as Appointment);
    });
    return appointments.length > 0 ? appointments : INITIAL_APPOINTMENTS;
  } catch (error) {
    console.warn("Falling back to offline appointment records", error);
    return INITIAL_APPOINTMENTS;
  }
}

// Fetch Daily Revenue
export async function fetchDailyRevenue(): Promise<RevenueData[]> {
  try {
    const querySnapshot = await getDocs(collection(db, "daily_revenue"));
    const revenue: RevenueData[] = [];
    querySnapshot.forEach((doc) => {
      revenue.push(doc.data() as RevenueData);
    });
    // Ensure chronological order
    const daysOrder = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    return revenue.length > 0 
      ? revenue.sort((a, b) => daysOrder.indexOf(a.period) - daysOrder.indexOf(b.period))
      : INITIAL_DAILY_REVENUE;
  } catch (error) {
    return INITIAL_DAILY_REVENUE;
  }
}

// Fetch Monthly Revenue
export async function fetchMonthlyRevenue(): Promise<RevenueData[]> {
  try {
    const querySnapshot = await getDocs(collection(db, "monthly_revenue"));
    const revenue: RevenueData[] = [];
    querySnapshot.forEach((doc) => {
      revenue.push(doc.data() as RevenueData);
    });
    // Ensure chronological order
    const monthsOrder = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return revenue.length > 0
      ? revenue.sort((a, b) => monthsOrder.indexOf(a.period) - monthsOrder.indexOf(b.period))
      : INITIAL_MONTHLY_REVENUE;
  } catch (error) {
    return INITIAL_MONTHLY_REVENUE;
  }
}

// Fetch Notifications
export async function fetchNotifications(): Promise<NotificationAlert[]> {
  try {
    const querySnapshot = await getDocs(collection(db, "notifications"));
    const notifications: NotificationAlert[] = [];
    querySnapshot.forEach((doc) => {
      notifications.push(doc.data() as NotificationAlert);
    });
    return notifications.length > 0 
      ? notifications.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
      : INITIAL_NOTIFICATIONS;
  } catch (error) {
    return INITIAL_NOTIFICATIONS;
  }
}

// Add Patient to Firestore
export async function addPatient(patient: Omit<Patient, "id">): Promise<Patient> {
  const newId = "pat-" + Math.floor(Math.random() * 10000);
  const newPatient: Patient = { ...patient, id: newId };
  try {
    await setDoc(doc(db, "patients", newId), newPatient);
    return newPatient;
  } catch (error) {
    console.error("Firestore error adding patient:", error);
    return newPatient; // return anyway for local state
  }
}

// Add Doctor to Firestore
export async function addDoctor(doctor: Omit<Doctor, "id">): Promise<Doctor> {
  const newId = "doc-" + Math.floor(Math.random() * 10000);
  const newDoctor: Doctor = { ...doctor, id: newId };
  try {
    await setDoc(doc(db, "doctors", newId), newDoctor);
    return newDoctor;
  } catch (error) {
    console.error("Firestore error adding doctor:", error);
    return newDoctor;
  }
}

// Add Appointment to Firestore
export async function addAppointment(appointment: Omit<Appointment, "id">): Promise<Appointment> {
  const newId = "apt-" + Math.floor(Math.random() * 10000);
  const newAppointment: Appointment = { ...appointment, id: newId };
  try {
    await setDoc(doc(db, "appointments", newId), newAppointment);
    return newAppointment;
  } catch (error) {
    console.error("Firestore error adding appointment:", error);
    return newAppointment;
  }
}

// Update Appointment Status
export async function updateAppointmentStatus(id: string, status: "Scheduled" | "Completed" | "No Show"): Promise<void> {
  try {
    await updateDoc(doc(db, "appointments", id), { status });
  } catch (error) {
    console.error("Firestore error updating appointment status:", error);
  }
}

// Dismiss Notification
export async function dismissNotification(id: string): Promise<void> {
  try {
    await updateDoc(doc(db, "notifications", id), { read: true });
  } catch (error) {
    console.error("Firestore error dismissing notification:", error);
  }
}

// Request AI Insights from backend
export async function getAIInsights(stats: DashboardStats, departmentStats: Record<string, number>): Promise<AIInsights> {
  try {
    const response = await fetch("/api/ai-insights", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        totalPatients: stats.totalPatients,
        todayAppointments: stats.todayAppointments,
        availableBeds: stats.availableBeds,
        occupiedBeds: stats.occupiedBeds,
        revenue: stats.revenue,
        emergencyCases: stats.emergencyCases,
        activeDoctors: stats.activeDoctors,
        departmentStats,
      }),
    });

    const result = await response.json();
    if (result.success && result.data) {
      return result.data;
    }
    throw new Error(result.error || "Unknown error generating AI insights");
  } catch (error) {
    console.error("Failed requesting AI insights. Falling back to local offline insights engine.", error);
    // Return standard fallback
    return {
      predictedPatientLoad: [
        { day: "Mon", load: 120 },
        { day: "Tue", load: 135 },
        { day: "Wed", load: 110 },
        { day: "Thu", load: 145 },
        { day: "Fri", load: 162 },
        { day: "Sat", load: 95 },
        { day: "Sun", load: 78 }
      ],
      staffingRequirements: [
        { department: "Emergency", current: 8, recommended: 11, reason: "Peak trauma hours anticipated over weekend." },
        { department: "ICU", current: 6, recommended: 8, reason: "ICU bed occupancy is hovering at 90%." },
        { department: "Pediatrics", current: 5, recommended: 5, reason: "Adequate capacity to match normal children outpatient numbers." },
        { department: "Cardiology", current: 4, recommended: 5, reason: "Cardiovascular clinics are running behind schedule." }
      ],
      anomalyDetection: {
        isAnomaly: stats.occupiedBeds / (stats.occupiedBeds + stats.availableBeds) > 0.8,
        severity: "medium",
        description: "ICU beds are approaching near-capacity. Emergency visits are above historical averages for this weekday."
      },
      efficiencyRecommendations: [
        "Institute early morning discharge rounds to accelerate clinical bed recovery throughput.",
        "Implement rapid clinical assessment desk in secondary triage waiting zone.",
        "Utilize smart clinical reminders to resolve doctor consulting times."
      ],
      executiveSummary: `Hospital BI analytics identifies that today's clinic is operating under elevated capacity constraints. With a current bed occupancy of ${Math.round((stats.occupiedBeds / (stats.occupiedBeds + stats.availableBeds)) * 100)}%, operational triage flows should be closely monitored. Recommended actions are nurse shift realignment and morning discharge coordination.`
    };
  }
}
