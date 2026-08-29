import {
  createPatient,
  getPatient,
  searchPatients,
  updatePatientPhone,
  deletePatient,
} from "./patients.js";

import {
  createDoctor,
  getDoctor,
  listDoctorsBySpecialty,
  deleteDoctor,
} from "./doctors.js";

import {
  bookAppointment,
  getAppointmentFull,
  getDoctorUpcomingAppointments,
  setAppointmentStatus,
  cancelAllPatientAppointments,
  deleteAppointment,
} from "./appointments.js";

import { prisma } from "./lib/prisma.js";

async function main(): Promise<void> {
  console.log("\n=== PATIENT CRUD ===");

  const patient = await createPatient(
    "Test Patient",
    "test.patient@email.com",
    "9999999999",
    new Date("2000-01-01")
  );
  console.log("createPatient:", patient);

  const foundPatient = await getPatient(patient.id);
  console.log("getPatient:", foundPatient);

  const searchedPatients = await searchPatients("Test");
  console.log("searchPatients:", searchedPatients);

  const updatedPatient = await updatePatientPhone(
    patient.id,
    "8888888888"
  );
  console.log("updatePatientPhone:", updatedPatient);

  console.log("\n=== DOCTOR CRUD ===");

  const doctor = await createDoctor(
    "Dr. Test Doctor",
    "Cardiology",
    "test.doctor@hospital.com"
  );
  console.log("createDoctor:", doctor);

  const foundDoctor = await getDoctor(doctor.id);
  console.log("getDoctor:", foundDoctor);

  const cardiologists = await listDoctorsBySpecialty("Cardiology");
  console.log("listDoctorsBySpecialty:", cardiologists);

  console.log("\n=== APPOINTMENT CRUD ===");

  const appointment = await bookAppointment(
    patient.id,
    doctor.id,
    new Date("2026-09-10T10:00:00"),
    "Test appointment"
  );
  console.log("bookAppointment:", appointment);

  const fullAppointment = await getAppointmentFull(appointment.id);
  console.log("getAppointmentFull:", fullAppointment);

  const upcomingAppointments = await getDoctorUpcomingAppointments(
    doctor.id,
    new Date("2026-09-01T00:00:00")
  );
  console.log(
    "getDoctorUpcomingAppointments:",
    upcomingAppointments
  );

  const updatedAppointment = await setAppointmentStatus(
    appointment.id,
    "completed"
  );
  console.log("setAppointmentStatus:", updatedAppointment);

  const cancelledAppointments =
    await cancelAllPatientAppointments(patient.id);
  console.log(
    "cancelAllPatientAppointments:",
    cancelledAppointments
  );

  console.log("\n=== DELETE OPERATIONS ===");

  const deletedAppointment = await deleteAppointment(appointment.id);
  console.log("deleteAppointment:", deletedAppointment);

  const deletedDoctor = await deleteDoctor(doctor.id);
  console.log("deleteDoctor:", deletedDoctor);

  const deletedPatient = await deletePatient(patient.id);
  console.log("deletePatient:", deletedPatient);

  console.log("\n=== ALL TESTS COMPLETED SUCCESSFULLY ===");
}

main()
  .catch((error: unknown) => {
    console.error("Test failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });