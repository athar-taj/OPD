package com.backend.opd.controller;

import com.backend.opd.dto.DoctorRequest;
import com.backend.opd.entity.Doctor;
import com.backend.opd.service.DoctorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctors")
@RequiredArgsConstructor
public class DoctorController {
    private final DoctorService doctorService;

    @GetMapping
    public ResponseEntity<List<Doctor>> getAll() { return ResponseEntity.ok(doctorService.findAll()); }

    @PostMapping
    public ResponseEntity<Doctor> create(@Valid @RequestBody DoctorRequest req) {
        return ResponseEntity.ok(doctorService.register(req));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Doctor> update(@PathVariable Long id, @Valid @RequestBody DoctorRequest req) {
        return ResponseEntity.ok(doctorService.update(id, req));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        doctorService.delete(id); return ResponseEntity.noContent().build();
    }
}
