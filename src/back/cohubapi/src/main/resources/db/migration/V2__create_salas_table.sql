CREATE TABLE salas (
    id CHAR(36) NOT NULL PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    capacidade INT NOT NULL,
    tipo VARCHAR(50) NOT NULL,
    rua VARCHAR(120) NOT NULL,
    bairro VARCHAR(100) NOT NULL,
    cidade VARCHAR(100) NOT NULL,
    valor_hora DECIMAL(10, 2) NOT NULL
);

INSERT INTO salas (id, nome, capacidade, tipo, rua, bairro, cidade, valor_hora)
VALUES
    ('11111111-1111-1111-1111-111111111111', 'Sala 01', 1, 'Sala Individual', 'Av. Afonso Pena, 1000', 'Centro', 'Belo Horizonte', 50.00),
    ('22222222-2222-2222-2222-222222222222', 'Sala 02', 4, 'Sala Compartilhada', 'Av. Afonso Pena, 3000', 'Centro', 'Belo Horizonte', 100.00),
    ('33333333-3333-3333-3333-333333333333', 'Sala 03', 10, 'Sala de Reuniao', 'Rua da Bahia, 500', 'Lourdes', 'Belo Horizonte', 300.00);
