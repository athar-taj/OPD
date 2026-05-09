package com.backend.opd.controller;

import com.backend.opd.dto.AppointmentRequest;
import com.backend.opd.entity.Appointment;
import com.backend.opd.service.AppointmentService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/appointments")
@RequiredArgsConstructor
public class AppointmentController {

    private final AppointmentService appointmentService;

    @PostMapping
    public ResponseEntity<Appointment> book(@Valid @RequestBody AppointmentRequest req) {
        return ResponseEntity.status(HttpStatus.CREATED).body(appointmentService.book(req));
    }

    @GetMapping
    public ResponseEntity<List<Appointment>> getAll(
            @RequestParam(required = false) Long patientId,
            @RequestParam(required = false) Long doctorId) {
        if (patientId != null) return ResponseEntity.ok(appointmentService.findByPatientId(patientId));
        if (doctorId != null) return ResponseEntity.ok(appointmentService.findByDoctorId(doctorId));
        return ResponseEntity.ok(appointmentService.findAll());
    }

    @GetMapping("/today")
    public ResponseEntity<List<Appointment>> getToday(
            @RequestParam(required = false) Long patientId,
            @RequestParam(required = false) Long doctorId) {
        List<Appointment> list = appointmentService.findToday();
        if (patientId != null) list = list.stream().filter(a -> a.getPatient().getId().equals(patientId)).toList();
        if (doctorId != null) list = list.stream().filter(a -> a.getDoctor().getId().equals(doctorId)).toList();
        return ResponseEntity.ok(list);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Appointment> getById(@PathVariable Long id) {
        return ResponseEntity.ok(appointmentService.findById(id));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<Appointment>> getByPatient(@PathVariable Long patientId) {
        return ResponseEntity.ok(appointmentService.findByPatient(patientId));
    }

    @PutMapping("/{id}/cancel")
    public ResponseEntity<Appointment> cancel(@PathVariable Long id) {
        return ResponseEntity.ok(appointmentService.cancel(id));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Appointment> update(@PathVariable Long id, @Valid @RequestBody AppointmentRequest req) {
        return ResponseEntity.ok(appointmentService.update(id, req));
    }
}
