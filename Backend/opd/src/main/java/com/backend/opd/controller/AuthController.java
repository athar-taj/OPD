    package com.backend.opd.controller;

import com.backend.opd.dto.LoginRequest;
import com.backend.opd.repository.DoctorRepository;
import com.backend.opd.repository.PatientRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {
    private final PatientRepository patientRepository;
    private final DoctorRepository doctorRepository;

    @PostMapping("/login")
    public ResponseEntity<?> login(@Valid @RequestBody LoginRequest req) {
        Map<String, Object> response = new HashMap<>();
        response.put("role", req.getRole());
        
        if ("PATIENT".equals(req.getRole())) {
            var patient = patientRepository.findByPhone(req.getMobile())
                .orElseThrow(() -> new RuntimeException("Patient not found with this mobile number"));
            response.put("user", patient);
            return ResponseEntity.ok(response);
        } else if ("DOCTOR".equals(req.getRole())) {
            var doctor = doctorRepository.findByMobile(req.getMobile())
                .orElseThrow(() -> new RuntimeException("Doctor not found with this mobile number"));
            response.put("user", doctor);
            return ResponseEntity.ok(response);
        }
        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Invalid role");
    }
}
