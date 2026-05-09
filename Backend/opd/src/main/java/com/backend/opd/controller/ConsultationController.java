package com.backend.opd.controller;

import com.backend.opd.dto.ConsultationRequest;
import com.backend.opd.entity.Consultation;
import com.backend.opd.service.ConsultationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/consultations")
@RequiredArgsConstructor
public class ConsultationController {

    private final ConsultationService consultationService;

    /** Create or update a consultation for a given appointment */
    @PostMapping("/appointment/{appointmentId}")
    public ResponseEntity<Consultation> saveOrUpdate(
            @PathVariable Long appointmentId,
            @Valid @RequestBody ConsultationRequest req) {
        return ResponseEntity.ok(consultationService.saveOrUpdate(appointmentId, req));
    }

    /** Mark a consultation as complete */
    @PatchMapping("/appointment/{appointmentId}/complete")
    public ResponseEntity<Consultation> markComplete(@PathVariable Long appointmentId) {
        return ResponseEntity.ok(consultationService.markComplete(appointmentId));
    }

    /** Get all completed consultations for a patient */
    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Consultation>> getCompletedByPatient(@PathVariable Long patientId) {
        return ResponseEntity.ok(consultationService.findCompletedByPatient(patientId));
    }

    /** Get consultation for a specific appointment */
    @GetMapping("/appointment/{appointmentId}")
    public ResponseEntity<Consultation> getByAppointment(@PathVariable Long appointmentId) {
        return ResponseEntity.ok(consultationService.findByAppointment(appointmentId));
    }
}
