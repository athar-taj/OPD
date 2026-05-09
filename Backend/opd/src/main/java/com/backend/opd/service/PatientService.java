package com.backend.opd.service;

import com.backend.opd.dto.PatientRequest;
import com.backend.opd.entity.Appointment;
import com.backend.opd.entity.Patient;
import com.backend.opd.repository.AppointmentRepository;
import com.backend.opd.repository.ConsultationRepository;
import com.backend.opd.repository.PatientRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional
public class PatientService {

    private final PatientRepository patientRepository;
    private final AppointmentRepository appointmentRepository;
    private final ConsultationRepository consultationRepository;

    public Patient register(PatientRequest req) {
        Patient patient = Patient.builder()
                .name(req.getName())
                .gender(req.getGender())
                .bloodGroup(req.getBloodGroup())
                .age(req.getAge())
                .ageUnit(req.getAgeUnit())
                .phone(req.getPhone())
                .build();
        return patientRepository.save(patient);
    }

    @Transactional(readOnly = true)
    public List<Patient> findAll() {
        return patientRepository.findAll();
    }

    @Transactional(readOnly = true)
    public Patient findById(Long id) {
        return patientRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Patient not found with id: " + id));
    }

    @Transactional(readOnly = true)
    public List<Patient> search(String query) {
        return patientRepository.searchByNameOrPhone(query);
    }

    public Patient update(Long id, PatientRequest req) {
        Patient patient = findById(id);
        patient.setName(req.getName());
        patient.setGender(req.getGender());
        patient.setBloodGroup(req.getBloodGroup());
        patient.setAge(req.getAge());
        patient.setAgeUnit(req.getAgeUnit());
        patient.setPhone(req.getPhone());
        return patientRepository.save(patient);
    }

    public void delete(Long id) {
        List<Appointment> appointments = appointmentRepository.findByPatientId(id);
        for (Appointment appt : appointments) {
            consultationRepository.findByAppointmentId(appt.getId())
                .ifPresent(c -> {
                    consultationRepository.delete(c);
                    consultationRepository.flush();
                });
            appointmentRepository.delete(appt);
            appointmentRepository.flush();
        }
        patientRepository.deleteById(id);
    }
}
