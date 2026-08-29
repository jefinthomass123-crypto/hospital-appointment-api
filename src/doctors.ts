import { prisma } from "./lib/prisma.js";
import { Prisma } from "./generated/prisma/client.js";

export async function createDoctor(
  name: string,
  specialty: string,
  email: string
): Promise<Prisma.DoctorGetPayload<object>> {
  return prisma.doctor.create({
    data: {
      name,
      specialty,
      email,
    },
  });
}

export async function getDoctor(
  id: number
): Promise<Prisma.DoctorGetPayload<{
  include: { Appointments: true };
}>> {
  return prisma.doctor.findUniqueOrThrow({
    where: { id },
    include: {
      Appointments: true,
    },
  });
}

export async function listDoctorsBySpecialty(
  specialty: string
): Promise<Prisma.DoctorGetPayload<object>[]> {
  return prisma.doctor.findMany({
    where: {
      specialty: {
        equals: specialty,
        mode: "insensitive",
      },
    },
    orderBy: {
      name: "asc",
    },
  });
}

export async function deleteDoctor(
  id: number
): Promise<Prisma.DoctorGetPayload<object>> {
  return prisma.doctor.delete({
    where: { id },
  });
}