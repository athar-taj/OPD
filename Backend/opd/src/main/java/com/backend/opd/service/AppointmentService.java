package com.backend.opd.service;

import com.backend.opd.dto.AppointmentRequest;
import com.backend.opd.entity.Appointment;
import com.backend.opd.entity.Doctor;
import com.backend.opd.entity.Patient;
import com.backend.opd.repository.AppointmentRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class AppointmentService {

    private final AppointmentRepository appointmentRepository;
    private final PatientService patientService;
    private final DoctorService doctorService;

    public Appointment book(AppointmentRequest req) {
        Patient patient = patientService.findById(req.getPatientId());
        Doctor doctor = doctorService.findById(req.getDoctorId());
        Appointment appointment = Appointment.builder()
                .patient(patient)
                .doctor(doctor)
                .appointmentDateTime(req.getAppointmentDateTime())
                .status(Appointment.AppointmentStatus.SCHEDULED)
                .build();
        return appointmentRepository.save(appointment);
    }

    @Transactional(readOnly = true)
    public List<Appointment> findAll() { return appointmentRepository.findAll(); }
    public List<Appointment> findByPatientId(Long id) { return appointmentRepository.findByPatientId(id); }
    public List<Appointment> findByDoctorId(Long id) { return appointmentRepository.findByDoctorId(id); }

    @Transactional(readOnly = true)
    public List<Appointment> findToday() {
        return appointmentRepository.findByDate(LocalDate.now());
    }

    @Transactional(readOnly = true)
    public Appointment findById(Long id) {
        return appointmentRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Appointment not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<Appointment> findByPatient(Long patientId) {
        return appointmentRepository.findByPatientId(patientId);
    }

    public Appointment cancel(Long id) {
        Appointment appointment = findById(id);
        appointment.setStatus(Appointment.AppointmentStatus.CANCELLED);
        return appointmentRepository.save(appointment);
    }

    public Appointment update(Long id, AppointmentRequest req) {
        Appointment appointment = findById(id);
        if (req.getDoctorId() != null) {
            appointment.setDoctor(doctorService.findById(req.getDoctorId()));
        }
        if (req.getAppointmentDateTime() != null) {
            appointment.setAppointmentDateTime(req.getAppointmentDateTime());
        }
        return appointmentRepository.save(appointment);
    }
}
