package com.cohub.cohubapi.room.repository;

import com.cohub.cohubapi.room.entity.Sala;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.repository.query.Param;

import jakarta.persistence.LockModeType;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

public interface SalaRepository extends JpaRepository<Sala, UUID> {

    @Override
    @EntityGraph(attributePaths = {"dono"})
    List<Sala> findAll();

    @Query("select sala from Sala sala left join fetch sala.recursos where sala.id = :id")
    @EntityGraph(attributePaths = {"dono", "recursos"})
    Optional<Sala> findByIdWithDetails(UUID id);

    @EntityGraph(attributePaths = {"dono", "recursos"})
    Optional<Sala> findByIdAndAtivoTrue(UUID id);

    @Query("select sala from Sala sala where sala.id = :id and sala.ativo = true")
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @EntityGraph(attributePaths = {"dono", "recursos"})
    Optional<Sala> findByIdAndAtivoTrueForUpdate(@Param("id") UUID id);
}
