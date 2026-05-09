package com.backend.opd.repository;

import com.backend.opd.entity.Appointment;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;

public interface AppointmentRepository extends JpaRepository<Appointment, Long> {

    @Query("SELECT a FROM Appointment a WHERE CAST(a.appointmentDateTime AS date) = :date ORDER BY a.appointmentDateTime ASC")
    List<Appointment> findByDate(@Param("date") LocalDate date);

    List<Appointment> findByPatientId(Long patientId);
    List<Appointment> findByDoctorId(Long doctorId);
}
