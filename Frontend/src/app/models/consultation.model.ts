import { Appointment } from './appointment.model';

export interface Consultation {
  id?: number;
  appointment: Appointment;
  bloodPressure: string;
  temperature: string;
  notes: string;
  completed: boolean;
}
