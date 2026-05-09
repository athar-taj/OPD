import { Patient } from './patient.model';

export interface Appointment {
  id?: number;
  patient: Patient;
  doctor: any;
  appointmentDateTime: string;
  status: 'SCHEDULED' | 'COMPLETED' | 'CANCELLED';
}
