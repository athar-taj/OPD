package com.backend.opd.dto;

import jakarta.validation.constraints.*;
import lombok.Data;

@Data
public class PatientRequest {

    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 100)
    @Pattern(regexp = "^[a-zA-Z\\s]+$", message = "Name must contain only letters and spaces")
    private String name;

    @NotNull(message = "Gender is required")
    private com.backend.opd.entity.Gender gender;

    private com.backend.opd.entity.BloodGroup bloodGroup;

    @NotNull(message = "Age is required")
    @Min(0) @Max(150)
    private Integer age;

    @NotBlank(message = "Age unit is required")
    @Pattern(regexp = "Years|Months")
    private String ageUnit = "Years";

    @NotBlank(message = "Phone is required")
    @Pattern(regexp = "\\d{10}", message = "Phone must be 10 digits")
    private String phone;
}
