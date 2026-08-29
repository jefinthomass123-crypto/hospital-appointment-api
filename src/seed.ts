import { prisma } from "./lib/prisma.js";

async function main(): Promise<void> {
  console.log("Starting seed...");

  // Clear existing data
  await prisma.appointment.deleteMany();
  await prisma.patient.deleteMany();
  await prisma.doctor.deleteMany();

  // Create doctors
  const doctor1 = await prisma.doctor.create({
    data: {
      name: "Dr. Anil Kumar",
      specialty: "Cardiology",
      email: "anil.kumar@hospital.com",
    },
  });

  const doctor2 = await prisma.doctor.create({
    data: {
      name: "Dr. Priya Sharma",
      specialty: "Neurology",
      email: "priya.sharma@hospital.com",
    },
  });

  // Create patients
  const patient1 = await prisma.patient.create({
    data: {
      name: "Rahul Patel",
      email: "rahul.patel@email.com",
      phone: "9876543210",
      dateOfBirth: new Date("1995-05-15"),
    },
  });

  const patient2 = await prisma.patient.create({
    data: {
      name: "Sneha Rao",
      email: "sneha.rao@email.com",
      phone: "9876501234",
      dateOfBirth: new Date("1998-09-20"),
    },
  });

  // Create appointments
  const appointment1 = await prisma.appointment.create({
    data: {
      appointmentDate: new Date("2026-09-01T10:00:00"),
      status: "scheduled",
      notes: "Regular checkup",
      Patient: {
        connect: {
          id: patient1.id,
        },
      },
      Doctor: {
        connect: {
          id: doctor1.id,
        },
      },
    },
  });

  const appointment2 = await prisma.appointment.create({
    data: {
      appointmentDate: new Date("2026-09-02T14:00:00"),
      status: "scheduled",
      notes: "Initial consultation",
      Patient: {
        connect: {
          id: patient2.id,
        },
      },
      Doctor: {
        connect: {
          id: doctor2.id,
        },
      },
    },
  });

  console.log("Doctors created:", doctor1.name, "and", doctor2.name);
  console.log("Patients created:", patient1.name, "and", patient2.name);
  console.log("Appointments created:", appointment1.id, "and", appointment2.id);
  console.log("Seed completed successfully!");
}

main()
  .catch((error: unknown) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

