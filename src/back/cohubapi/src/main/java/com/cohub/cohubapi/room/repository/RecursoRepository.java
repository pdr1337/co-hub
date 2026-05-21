package com.cohub.cohubapi.room.repository;

import com.cohub.cohubapi.room.entity.Recurso;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface RecursoRepository extends JpaRepository<Recurso, UUID> {
}
