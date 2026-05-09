import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Consultation } from '../models/consultation.model';

@Injectable({ providedIn: 'root' })
export class ConsultationService {
  private readonly base = 'http://localhost:8080/api/consultations';

  constructor(private http: HttpClient) {}

  getByAppointment(appointmentId: number): Observable<Consultation> {
    return this.http.get<Consultation>(`${this.base}/appointment/${appointmentId}`);
  }

  saveOrUpdate(appointmentId: number, payload: Partial<Consultation>): Observable<Consultation> {
    return this.http.post<Consultation>(`${this.base}/appointment/${appointmentId}`, payload);
  }

  markComplete(appointmentId: number): Observable<Consultation> {
    return this.http.patch<Consultation>(`${this.base}/appointment/${appointmentId}/complete`, {});
  }

  getCompletedByPatient(patientId: number): Observable<Consultation[]> {
    return this.http.get<Consultation[]>(`${this.base}/patient/${patientId}`);
  }
}
