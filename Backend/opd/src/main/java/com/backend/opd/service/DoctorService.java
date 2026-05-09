package com.backend.opd.service;

import com.backend.opd.dto.DoctorRequest;
import com.backend.opd.entity.Doctor;
import com.backend.opd.repository.DoctorRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class DoctorService {
    private final DoctorRepository doctorRepository;

    public Doctor register(DoctorRequest req) {
        return doctorRepository.save(Doctor.builder()
                .name(req.getName())
                .mobile(req.getMobile())
                .specialty(req.getSpecialty())
                .build());
    }

    public List<Doctor> findAll() { return doctorRepository.findAll(); }

    public Doctor findById(Long id) {
        return doctorRepository.findById(id).orElseThrow(() -> new RuntimeException("Doctor not found"));
    }

    public Doctor update(Long id, DoctorRequest req) {
        Doctor doc = findById(id);
        doc.setName(req.getName());
        doc.setMobile(req.getMobile());
        doc.setSpecialty(req.getSpecialty());
        return doctorRepository.save(doc);
    }

    public void delete(Long id) { doctorRepository.deleteById(id); }
}
