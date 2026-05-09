import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppointmentService } from '../../services/appointment.service';
import { PatientService } from '../../services/patient.service';
import { DoctorService, Doctor } from '../../services/doctor.service';
import { AuthService } from '../../services/auth.service';
import { Appointment } from '../../models/appointment.model';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointments.component.html',
  styleUrls: ['./appointments.component.css'],
})
export class AppointmentsComponent implements OnInit {
  appointments: Appointment[] = [];
  todayOnly = true;
  patients: Patient[] = [];
  doctors: Doctor[] = [];
  loading = false;
  error = '';
  success = '';

  showForm = false;
  editingId: number | null = null;
  form: any = { patientId: 0, doctorId: 0, appointmentDateTime: '' };
  fieldErrors: { [key: string]: string } = {};

  get isFormValid(): boolean {
    return !!(this.form.patientId && this.form.doctorId && this.form.appointmentDateTime);
  }

  constructor(
    private appointmentService: AppointmentService,
    private patientService: PatientService,
    private doctorService: DoctorService,
    public authService: AuthService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.load();
    this.patientService.getAll().subscribe(p => { this.patients = p; this.cdr.detectChanges(); });
    this.doctorService.getAll().subscribe(d => { this.doctors = d; this.cdr.detectChanges(); });
  }

  load() {
    this.loading = true;
    this.cdr.detectChanges();
    
    const user = this.authService.getCurrentUser();
    let patientId: number | undefined;
    let doctorId: number | undefined;
    
    if (user?.role === 'PATIENT') patientId = user.user.id;
    if (user?.role === 'DOCTOR') doctorId = user.user.id;

    const req = this.todayOnly
      ? this.appointmentService.getToday(patientId, doctorId)
      : this.appointmentService.getAll(patientId, doctorId);
    req.subscribe({
      next: (data) => { this.appointments = data; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.error = 'Failed to load appointments'; this.loading = false; this.cdr.detectChanges(); }
    });
  }

  toggleView() { this.todayOnly = !this.todayOnly; this.load(); }

  openBook() {
    this.editingId = null;
    this.form = { patientId: 0, doctorId: 0, appointmentDateTime: '' };
    
    const user = this.authService.getCurrentUser();
    if (user?.role === 'PATIENT') {
      this.form.patientId = user.user.id;
    }
    
    this.showForm = true;
    this.clearMessages();
  }

  openEdit(a: Appointment) {
    this.editingId = a.id!;
    this.form = {
      patientId: a.patient.id,
      doctorId: a.doctor?.id,
      // Format datetime to local YYYY-MM-DDTHH:mm for datetime-local input
      appointmentDateTime: new Date(a.appointmentDateTime).toLocaleString('sv-SE').replace(' ', 'T').slice(0, 16)
    };
    this.showForm = true;
    this.clearMessages();
  }

  closeForm() { this.showForm = false; this.cdr.detectChanges(); }

  book() {
    this.fieldErrors = {};
    if (!this.form.patientId || !this.form.doctorId || !this.form.appointmentDateTime) {
      this.showMsg('All fields are required', true); return;
    }
    const payload = {
      ...this.form,
      appointmentDateTime: new Date(this.form.appointmentDateTime).toISOString().slice(0, 19)
    };

    const request = this.editingId 
      ? this.appointmentService.update(this.editingId, payload)
      : this.appointmentService.book(payload);

    request.subscribe({
      next: () => { this.showMsg(this.editingId ? 'Appointment updated!' : 'Appointment booked!'); this.closeForm(); this.load(); },
      error: (e) => { 
        this.fieldErrors = e.error?.details || {};
        this.showMsg(e.error?.message || (this.editingId ? 'Update failed' : 'Booking failed'), true);
      }
    });
  }

  cancel(id: number) {
    if (!confirm('Cancel this appointment?')) return;
    this.appointmentService.cancel(id).subscribe({
      next: () => { this.showMsg('Appointment cancelled.'); this.load(); },
      error: () => { this.showMsg('Cancel failed', true); }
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
