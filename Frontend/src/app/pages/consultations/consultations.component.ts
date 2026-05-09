import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ConsultationService } from '../../services/consultation.service';
import { AppointmentService } from '../../services/appointment.service';
import { PatientService } from '../../services/patient.service';
import { Consultation } from '../../models/consultation.model';
import { Appointment } from '../../models/appointment.model';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-consultations',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './consultations.component.html',
  styleUrls: ['./consultations.component.css'],
})
export class ConsultationsComponent implements OnInit {
  patients: Patient[] = [];
  selectedPatientId: number | null = null;
  appointments: Appointment[] = [];
  completedConsultations: Consultation[] = [];

  // Active consultation editing
  activeAppointmentId: number | null = null;
  activeConsultation: Partial<Consultation> = {};
  existingConsultation: Consultation | null = null;
  fieldErrors: { [key: string]: string } = {};

  loading = false;
  error = '';
  success = '';

  get isFormValid(): boolean {
    return !!(
      this.activeConsultation.bloodPressure && this.activeConsultation.bloodPressure.trim() &&
      this.activeConsultation.temperature && this.activeConsultation.temperature.trim() &&
      this.activeConsultation.notes && this.activeConsultation.notes.trim()
    );
  }

  constructor(
    private consultationService: ConsultationService,
    private appointmentService: AppointmentService,
    private patientService: PatientService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.patientService.getAll().subscribe(p => { this.patients = p; this.cdr.detectChanges(); });
  }

  onPatientSelect() {
    if (!this.selectedPatientId) return;
    this.loading = true;
    this.clearMessages();
    this.activeAppointmentId = null;
    this.existingConsultation = null;
    this.cdr.detectChanges();

    this.appointmentService.getByPatient(this.selectedPatientId).subscribe(appts => {
      this.appointments = appts.filter(a => a.status === 'SCHEDULED' || a.status === 'COMPLETED');
      this.loading = false;
      this.cdr.detectChanges();
    });

    this.consultationService.getCompletedByPatient(this.selectedPatientId).subscribe(c => {
      this.completedConsultations = c;
      this.cdr.detectChanges();
    });
  }

  selectAppointment(appt: Appointment) {
    if (appt.status === 'COMPLETED') return;
    this.activeAppointmentId = appt.id!;
    this.activeConsultation = { bloodPressure: '', temperature: '', notes: '' };
    this.existingConsultation = null;

    // Try to load existing consultation
    this.consultationService.getByAppointment(appt.id!).subscribe({
      next: (c) => {
        this.existingConsultation = c;
        this.activeConsultation = {
          bloodPressure: c.bloodPressure,
          temperature: c.temperature,
          notes: c.notes
        };
        this.cdr.detectChanges();
      },
      error: () => { this.cdr.detectChanges(); /* no consultation yet — fine */ }
    });
  }

  saveConsultation() {
    if (!this.activeAppointmentId) return;
    this.fieldErrors = {};
    this.consultationService.saveOrUpdate(this.activeAppointmentId, this.activeConsultation).subscribe({
      next: (c) => {
        this.existingConsultation = c;
        this.showMsg('Consultation saved!');
      },
      error: (e) => { 
        this.fieldErrors = e.error?.details || {};
        this.showMsg(e.error?.message || 'Save failed', true);
      }
    });
  }

  markComplete() {
    if (!this.activeAppointmentId) return;
    this.consultationService.markComplete(this.activeAppointmentId).subscribe({
      next: () => {
        this.showMsg('Consultation marked as complete!');
        this.activeAppointmentId = null;
        this.existingConsultation = null;
        this.onPatientSelect();
      },
      error: (e) => { this.showMsg(e.error?.message || 'Failed to mark complete', true); }
    });
  }

  formatDateTime(dt: string): string {
    return new Date(dt).toLocaleString('en-IN', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit'
    });
  }

  showMsg(msg: string, isError = false) {
    if (isError) this.error = msg; else this.success = msg;
    this.cdr.detectChanges();
    setTimeout(() => { this.error = ''; this.success = ''; this.cdr.detectChanges(); }, 2000);
  }

  clearMessages() { this.error = ''; this.success = ''; this.fieldErrors = {}; this.cdr.detectChanges(); }
}
