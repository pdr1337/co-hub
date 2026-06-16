CREATE TABLE pagamentos (
    id CHAR(36) NOT NULL PRIMARY KEY,
    -- reserva_id fica nullable e sem FK por enquanto: a tabela de reservas
    -- ainda nao existe no backend. A constraint sera adicionada em uma futura
    -- migration quando o modulo de reservas for implementado.
    reserva_id BIGINT NULL,
    metodo VARCHAR(20) NOT NULL,
    valor DECIMAL(10, 2) NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'PENDENTE',
    INDEX idx_pagamentos_reserva_id (reserva_id)
);
