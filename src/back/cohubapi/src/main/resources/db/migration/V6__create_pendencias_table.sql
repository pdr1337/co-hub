CREATE TABLE pendencias (
    id CHAR(36) NOT NULL PRIMARY KEY,
    -- reserva_id fica nullable e sem FK por enquanto: a tabela de reservas
    -- ainda nao existe no backend. A constraint sera adicionada em uma futura
    -- migration quando o modulo de reservas for implementado.
    reserva_id BIGINT NULL,
    cliente VARCHAR(100) NOT NULL,
    descricao TEXT NOT NULL,
    servicos_contratados VARCHAR(255) NULL,
    valor_adicional DECIMAL(10, 2) NULL,
    INDEX idx_pendencias_reserva_id (reserva_id)
);
