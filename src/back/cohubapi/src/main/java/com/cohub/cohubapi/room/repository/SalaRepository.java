package com.cohub.cohubapi.room.repository;

import com.cohub.cohubapi.room.entity.Sala;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

public interface SalaRepository extends JpaRepository<Sala, UUID> {
}
