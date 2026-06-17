package com.cohub.cohubapi.reserva.repository;

import com.cohub.cohubapi.reserva.entity.Reserva;
import com.cohub.cohubapi.reserva.entity.ReservaStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

public interface ReservaRepository extends JpaRepository<Reserva, UUID> {

    List<Reserva> findBySalaId(UUID salaId);

    @Query("""
            select distinct r
            from Reserva r
            join fetch r.cliente
            join fetch r.sala
            left join fetch r.recursosSelecionados
            where r.cliente.id = :clienteId
            order by r.inicioAt desc
            """)
    List<Reserva> findByClienteIdOrderByInicioAtDesc(@Param("clienteId") UUID clienteId);

    @Query("""
            select distinct r
            from Reserva r
            join fetch r.cliente
            join fetch r.sala
            left join fetch r.recursosSelecionados
            where r.sala.dono.id = :donoId
            order by r.inicioAt desc
            """)
    List<Reserva> findBySalaDonoIdOrderByInicioAtDesc(@Param("donoId") UUID donoId);

    @Query("""
            select case when count(r) > 0 then true else false end
            from Reserva r
            where r.sala.id = :salaId
              and r.status = :status
              and r.inicioAt < :fimAt
              and r.fimAt > :inicioAt
            """)
    boolean existsOverlappingReservation(
            @Param("salaId") UUID salaId,
            @Param("status") ReservaStatus status,
            @Param("inicioAt") LocalDateTime inicioAt,
            @Param("fimAt") LocalDateTime fimAt
    );
}
