package com.backend.opd.service;

import com.backend.opd.dto.ConsultationRequest;
import com.backend.opd.entity.Appointment;
import com.backend.opd.entity.Consultation;
import com.backend.opd.repository.ConsultationRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class ConsultationService {

    private final ConsultationRepository consultationRepository;
    private final AppointmentService appointmentService;

    public Consultation saveOrUpdate(Long appointmentId, ConsultationRequest req) {
        Appointment appointment = appointmentService.findById(appointmentId);

        Consultation consultation = consultationRepository.findByAppointmentId(appointmentId)
                .orElse(Consultation.builder().appointment(appointment).build());

        consultation.setBloodPressure(req.getBloodPressure());
        consultation.setTemperature(req.getTemperature());
        consultation.setNotes(req.getNotes());
        return consultationRepository.save(consultation);
    }

    public Consultation markComplete(Long appointmentId) {
        Consultation consultation = consultationRepository.findByAppointmentId(appointmentId)
                .orElseThrow(() -> new RuntimeException("No consultation found for appointment: " + appointmentId));

        consultation.setCompleted(true);
        Consultation saved = consultationRepository.save(consultation);

        // Update linked appointment status to COMPLETED — auto-flushed by JPA within same transaction
        saved.getAppointment().setStatus(Appointment.AppointmentStatus.COMPLETED);

        return saved;
    }

    @Transactional(readOnly = true)
    public List<Consultation> findCompletedByPatient(Long patientId) {
        return consultationRepository.findCompletedByPatientId(patientId);
    }

    @Transactional(readOnly = true)
    public Consultation findByAppointment(Long appointmentId) {
        return consultationRepository.findByAppointmentId(appointmentId)
                .orElseThrow(() -> new RuntimeException("No consultation found for appointment: " + appointmentId));
    }
}
