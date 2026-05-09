package com.backend.opd.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class ConsultationRequest {
    @NotBlank(message = "Blood pressure is required")
    private String bloodPressure;

    @NotBlank(message = "Temperature is required")
    private String temperature;

    @NotBlank(message = "Notes are required")
    private String notes;
}
