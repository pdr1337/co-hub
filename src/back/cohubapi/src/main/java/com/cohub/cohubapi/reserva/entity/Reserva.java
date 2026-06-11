package com.cohub.cohubapi.reserva.entity;

import com.cohub.cohubapi.room.entity.Sala;
import com.cohub.cohubapi.user.entity.Usuario;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PrePersist;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Entity
@Table(name = "reservas")
public class Reserva {

    @Id
    @Column(name = "id", nullable = false, updatable = false, columnDefinition = "char(36)")
    private UUID id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "cliente_id", nullable = false)
    private Usuario cliente;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "sala_id", nullable = false)
    private Sala sala;

    @Column(name = "inicio_at", nullable = false)
    private LocalDateTime inicioAt;

    @Column(name = "fim_at", nullable = false)
    private LocalDateTime fimAt;

    @Enumerated(EnumType.STRING)
    @Column(name = "status", nullable = false, length = 30)
    private ReservaStatus status;

    @OneToMany(mappedBy = "reserva", cascade = jakarta.persistence.CascadeType.ALL, orphanRemoval = true)
    private List<ReservaRecurso> recursosSelecionados = new ArrayList<>();

    @PrePersist
    void assignId() {
        if (id == null) {
            id = UUID.randomUUID();
        }
    }

    public UUID getId() {
        return id;
    }

    public void setId(UUID id) {
        this.id = id;
    }

    public Usuario getCliente() {
        return cliente;
    }

    public void setCliente(Usuario cliente) {
        this.cliente = cliente;
    }

    public Sala getSala() {
        return sala;
    }

    public void setSala(Sala sala) {
        this.sala = sala;
    }

    public LocalDateTime getInicioAt() {
        return inicioAt;
    }

    public void setInicioAt(LocalDateTime inicioAt) {
        this.inicioAt = inicioAt;
    }

    public LocalDateTime getFimAt() {
        return fimAt;
    }

    public void setFimAt(LocalDateTime fimAt) {
        this.fimAt = fimAt;
    }

    public ReservaStatus getStatus() {
        return status;
    }

    public void setStatus(ReservaStatus status) {
        this.status = status;
    }

    public List<ReservaRecurso> getRecursosSelecionados() {
        return recursosSelecionados;
    }

    public void setRecursosSelecionados(List<ReservaRecurso> recursosSelecionados) {
        this.recursosSelecionados.clear();
        if (recursosSelecionados == null) {
            return;
        }
        recursosSelecionados.forEach(this::addRecursoSelecionado);
    }

    public void addRecursoSelecionado(ReservaRecurso reservaRecurso) {
        reservaRecurso.setReserva(this);
        this.recursosSelecionados.add(reservaRecurso);
    }
}
