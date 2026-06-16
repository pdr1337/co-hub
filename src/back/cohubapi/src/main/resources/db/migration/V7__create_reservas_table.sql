ALTER TABLE salas
ADD COLUMN ativo BOOLEAN NOT NULL DEFAULT TRUE;

CREATE TABLE reservas (
    id CHAR(36) NOT NULL PRIMARY KEY,
    cliente_id CHAR(36) NOT NULL,
    sala_id CHAR(36) NOT NULL,
    inicio_at DATETIME NOT NULL,
    fim_at DATETIME NOT NULL,
    status VARCHAR(30) NOT NULL,
    CONSTRAINT fk_reservas_cliente FOREIGN KEY (cliente_id) REFERENCES usuarios(id),
    CONSTRAINT fk_reservas_sala FOREIGN KEY (sala_id) REFERENCES salas(id),
    INDEX idx_reservas_cliente_id (cliente_id),
    INDEX idx_reservas_sala_id (sala_id),
    INDEX idx_reservas_sala_status_periodo (sala_id, status, inicio_at, fim_at)
);

