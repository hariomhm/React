import { Client, Account, Databases, Storage } from "appwrite";

// --------------------
// Appwrite Client
// --------------------
const client = new Client();

client
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT) // e.g. https://cloud.appwrite.io/v1
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

// --------------------
// Services
// --------------------
export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);

// --------------------
// IDs (keep in one place)
// --------------------
export const DATABASE_ID = import.meta.env.VITE_DATABASE_ID;

// Collections
export const ROLES_COLLECTION = "roles";
export const DOCTORS_COLLECTION = "doctors";
export const CLINICS_COLLECTION = "clinics";
export const TIME_SLOTS_COLLECTION = "time_slots";
export const APPOINTMENTS_COLLECTION = "appointments";
export const AUDIT_LOGS_COLLECTION = "audit_logs";

// Storage buckets
export const PRESCRIPTIONS_BUCKET = "prescriptions";

// --------------------
// Export client (optional)
// --------------------
export default client;
