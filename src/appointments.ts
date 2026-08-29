import { prisma } from "./lib/prisma.js";
import { Prisma } from "./generated/prisma/client.js";

export async function bookAppointment(
  patientId: number,
  doctorId: number,
  appointmentDate: Date,
  notes?: string
): Promise<Prisma.AppointmentGetPayload<{
  include: {
    Patient: true;
    Doctor: true;
  };
}>> {
  return prisma.appointment.create({
    data: {
      appointmentDate,
      ...(notes !== undefined ? { notes } : {}),
      Patient: {
        connect: { id: patientId },
      },
      Doctor: {
        connect: { id: doctorId },
      },
    },
    include: {
      Patient: true,
      Doctor: true,
    },
  });
}

export async function getAppointmentFull(
  id: number
): Promise<Prisma.AppointmentGetPayload<{
  include: {
    Patient: true;
    Doctor: true;
  };
}>> {
  return prisma.appointment.findUniqueOrThrow({
    where: { id },
    include: {
      Patient: true,
      Doctor: true,
    },
  });
}

export async function getDoctorUpcomingAppointments(
  doctorId: number,
  fromDate: Date
): Promise<Prisma.AppointmentGetPayload<{
  include: {
    Patient: true;
  };
}>[]> {
  return prisma.appointment.findMany({
    where: {
      doctorId,
      appointmentDate: {
        gte: fromDate,
      },
      status: "scheduled",
    },
    include: {
      Patient: true,
    },
    orderBy: {
      appointmentDate: "asc",
    },
  });
}

export async function setAppointmentStatus(
  id: number,
  status: string
): Promise<Prisma.AppointmentGetPayload<object>> {
  return prisma.appointment.update({
    where: { id },
    data: { status },
  });
}

export async function cancelAllPatientAppointments(
  patientId: number
): Promise<Prisma.BatchPayload> {
  return prisma.appointment.updateMany({
    where: {
      patientId,
      status: "scheduled",
    },
    data: {
      status: "cancelled",
    },
  });
}

export async function deleteAppointment(
  id: number
): Promise<Prisma.AppointmentGetPayload<object>> {
  return prisma.appointment.delete({
    where: { id },
  });
}