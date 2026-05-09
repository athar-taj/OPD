package com.backend.opd.repository;

import com.backend.opd.entity.Consultation;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ConsultationRepository extends JpaRepository<Consultation, Long> {

    Optional<Consultation> findByAppointmentId(Long appointmentId);

    @Query("SELECT c FROM Consultation c WHERE c.appointment.patient.id = :patientId AND c.completed = true")
    List<Consultation> findCompletedByPatientId(@Param("patientId") Long patientId);
}
