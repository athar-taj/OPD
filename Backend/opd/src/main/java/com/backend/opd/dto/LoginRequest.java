package com.backend.opd.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class LoginRequest {
    @NotBlank(message = "Mobile is required")
    private String mobile;
    
    @NotBlank(message = "Role is required")
    private String role; // "PATIENT" or "DOCTOR"
}
