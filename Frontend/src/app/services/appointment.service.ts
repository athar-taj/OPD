import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Appointment } from '../models/appointment.model';

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private readonly base = 'http://localhost:8080/api/appointments';

  constructor(private http: HttpClient) {}

  getAll(patientId?: number, doctorId?: number): Observable<Appointment[]> {
    let params = '?';
    if (patientId) params += `patientId=${patientId}&`;
    if (doctorId) params += `doctorId=${doctorId}&`;
    return this.http.get<Appointment[]>(this.base + params);
  }

  getToday(patientId?: number, doctorId?: number): Observable<Appointment[]> {
    let params = '?';
    if (patientId) params += `patientId=${patientId}&`;
    if (doctorId) params += `doctorId=${doctorId}&`;
    return this.http.get<Appointment[]>(`${this.base}/today` + params);
  }

  getById(id: number): Observable<Appointment> {
    return this.http.get<Appointment>(`${this.base}/${id}`);
  }

  getByPatient(patientId: number): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.base}/patient/${patientId}`);
  }

  book(payload: { patientId: number; doctorName: string; appointmentDateTime: string }): Observable<Appointment> {
    return this.http.post<Appointment>(this.base, payload);
  }

  cancel(id: number): Observable<Appointment> {
    return this.http.put<Appointment>(`${this.base}/${id}/cancel`, {});
  }

  update(id: number, payload: { doctorId?: number; appointmentDateTime?: string }): Observable<Appointment> {
    return this.http.put<Appointment>(`${this.base}/${id}`, payload);
  }
}
