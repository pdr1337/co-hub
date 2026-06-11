CREATE TABLE reserva_recursos (
    id CHAR(36) PRIMARY KEY,
    reserva_id CHAR(36) NOT NULL,
    recurso_id CHAR(36) NOT NULL,
    nome VARCHAR(100) NOT NULL,
    quantidade INT NOT NULL,
    valor DECIMAL(10,2) NOT NULL,
    CONSTRAINT fk_reserva_recursos_reserva FOREIGN KEY (reserva_id) REFERENCES reservas(id) ON DELETE CASCADE,
    CONSTRAINT fk_reserva_recursos_recurso FOREIGN KEY (recurso_id) REFERENCES recursos(id)
);

CREATE INDEX idx_reserva_recursos_reserva_id ON reserva_recursos(reserva_id);
