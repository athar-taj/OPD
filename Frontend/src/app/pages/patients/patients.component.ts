import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PatientService } from '../../services/patient.service';
import { Patient } from '../../models/patient.model';

@Component({
  selector: 'app-patients',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './patients.component.html',
  styleUrls: ['./patients.component.css'],
})
export class PatientsComponent implements OnInit {
  patients: Patient[] = [];
  searchQuery = '';
  loading = false;
  error = '';
  success = '';

  showForm = false;
  editingId: number | null = null;
  deleteConfirmId: number | null = null;
  fieldErrors: { [key: string]: string } = {};

  form: Partial<Patient> & { ageUnit?: string } = { name: '', gender: 'Male', bloodGroup: undefined, age: undefined, ageUnit: 'Years', phone: '' };

  readonly genders = ['Male', 'Female', 'Other'];
  readonly ageUnits = ['Years', 'Months'];

  get nameError(): string {
    if (this.form.name !== undefined) {
      if (!this.form.name.trim()) return 'Name is required';
      if (this.form.name.trim().length < 2) return 'Name must be at least 2 characters';
      if (!/^[a-zA-Z\s]+$/.test(this.form.name)) return 'Name must contain only letters and spaces';
    }
    return '';
  }

  get ageError(): string {
    if (this.form.age !== undefined) {
      if (this.form.age < 0) return 'Age cannot be negative';
      if (this.form.age > 150) return 'Age cannot exceed 150';
    } else {
      return 'Age is required';
    }
    return '';
  }

  get phoneError(): string {
    if (this.form.phone !== undefined) {
      if (!this.form.phone) return 'Phone is required';
      if (!/^\d{10}$/.test(this.form.phone)) return 'Phone must be exactly 10 digits';
    }
    return '';
  }

  get isFormValid(): boolean {
    return !this.nameError && !this.ageError && !this.phoneError && !!this.form.gender && !!this.form.ageUnit;
  }

  constructor(private patientService: PatientService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.cdr.detectChanges();
    this.patientService.getAll(this.searchQuery || undefined).subscribe({
      next: (data) => { this.patients = data; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.error = 'Failed to load patients'; this.loading = false; this.cdr.detectChanges(); }
    });
  }

  onSearch() { this.load(); }

  clearSearch() { this.searchQuery = ''; this.load(); }

  openAdd() {
    this.editingId = null;
    this.form = { name: '', gender: 'Male', bloodGroup: undefined, age: undefined, ageUnit: 'Years', phone: '' };
    this.showForm = true;
    this.clearMessages();
  }

  openEdit(p: Patient) {
    this.editingId = p.id!;
    this.form = { name: p.name, gender: p.gender, bloodGroup: p.bloodGroup, age: p.age, ageUnit: p.ageUnit || 'Years', phone: p.phone };
    this.showForm = true;
    this.clearMessages();
  }

  closeForm() { this.showForm = false; this.cdr.detectChanges(); }

  submit() {
    this.fieldErrors = {};
    if (this.editingId) {
      this.patientService.update(this.editingId, this.form).subscribe({
        next: () => { this.showMsg('Patient updated!'); this.closeForm(); this.load(); },
        error: (e) => { 
          this.fieldErrors = e.error?.details || {};
          this.showMsg(e.error?.message || 'Update failed', true);
        }
      });
    } else {
      this.patientService.register(this.form).subscribe({
        next: () => { this.showMsg('Patient registered!'); this.closeForm(); this.load(); },
        error: (e) => { 
          this.fieldErrors = e.error?.details || {};
          this.showMsg(e.error?.message || 'Registration failed', true);
        }
      });
    }
  }

  promptDelete(id: number) {
    this.deleteConfirmId = id;
    this.cdr.detectChanges();
  }

  cancelDelete() {
    this.deleteConfirmId = null;
    this.cdr.detectChanges();
  }

  confirmDelete() {
    if (this.deleteConfirmId) {
      this.patientService.delete(this.deleteConfirmId).subscribe({
        next: () => { this.showMsg('Patient deleted.'); this.cancelDelete(); this.load(); },
        error: (e) => { this.showMsg(e.error?.message || 'Delete failed', true); this.cancelDelete(); }
      });
    }
  }

  showMsg(msg: string, isError = false) {
    if (isError) this.error = msg; else this.success = msg;
    this.cdr.detectChanges();
    setTimeout(() => { this.error = ''; this.success = ''; this.cdr.detectChanges(); }, 2000);
  }

  clearMessages() { this.error = ''; this.success = ''; this.fieldErrors = {}; this.cdr.detectChanges(); }
}
