import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DoctorService, Doctor } from '../../services/doctor.service';

@Component({
  selector: 'app-doctors',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './doctors.component.html'
})
export class DoctorsComponent implements OnInit {
  doctors: Doctor[] = [];
  loading = false;
  showForm = false;
  form: Partial<Doctor> = { name: '', mobile: '', specialty: '' };
  error = '';
  success = '';
  fieldErrors: any = {};

  constructor(private doctorService: DoctorService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.cdr.detectChanges();
    this.doctorService.getAll().subscribe({
      next: (data) => { this.doctors = data; this.loading = false; this.cdr.detectChanges(); },
      error: () => { this.showMsg('Failed to load doctors', true); this.loading = false; this.cdr.detectChanges(); }
    });
  }

  openAdd() {
    this.form = { name: '', mobile: '', specialty: '' };
    this.showForm = true;
    this.clearMessages();
  }

  closeForm() { this.showForm = false; this.cdr.detectChanges(); }

  submit() {
    this.fieldErrors = {};
    this.doctorService.register(this.form).subscribe({
      next: () => { this.showMsg('Consultant added successfully!'); this.closeForm(); this.load(); },
      error: (e) => {
        this.fieldErrors = e.error?.details || {};
        this.showMsg(e.error?.message || 'Registration failed', true);
      }
    });
  }

  showMsg(msg: string, isError = false) {
    if (isError) this.error = msg; else this.success = msg;
    this.cdr.detectChanges();
    setTimeout(() => { this.error = ''; this.success = ''; this.cdr.detectChanges(); }, 2000);
  }

  clearMessages() { this.error = ''; this.success = ''; this.fieldErrors = {}; this.cdr.detectChanges(); }
}
