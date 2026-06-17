package com.cohub.cohubapi.pendencia.repository;

import com.cohub.cohubapi.pendencia.entity.Pendencia;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.UUID;

public interface PendenciaRepository extends JpaRepository<Pendencia, UUID> {
    List<Pendencia> findByReservaIdIn(List<String> reservaIds);
}
