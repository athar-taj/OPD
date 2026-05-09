package com.backend.opd.entity;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;

@Entity
@Table(name = "patients")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Patient {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank(message = "Name is required")
    @Size(min = 2, max = 100)
    @Pattern(regexp = "^[a-zA-Z\\s]+$", message = "Name must contain only letters and spaces")
    @Column(nullable = false)
    private String name;

    @NotNull(message = "Gender is required")
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private Gender gender;

    @Enumerated(EnumType.STRING)
    @Column(name = "blood_group", length = 10)
    private BloodGroup bloodGroup;

    @NotNull(message = "Age is required")
    @Min(0) @Max(150)
    @Column(nullable = false)
    private Integer age;

    @NotBlank(message = "Age unit is required")
    @Pattern(regexp = "Years|Months", message = "Age unit must be Years or Months")
    @Column(name = "age_unit", length = 10)
    @Builder.Default
    private String ageUnit = "Years";

    @NotBlank(message = "Phone number is required")
    @Pattern(regexp = "\\d{10}", message = "Phone must be 10 digits")
    @Column(nullable = false, unique = true, length = 10)
    private String phone;
}
