ALTER TABLE salas ADD COLUMN imagem_sala_url VARCHAR(255);

ALTER TABLE salas ADD COLUMN mapa_url VARCHAR(500);

UPDATE salas
SET imagem_sala_url = CASE
    WHEN id = '11111111-1111-1111-1111-111111111111' THEN '/uploads/rooms/sala-01.jpg'
    WHEN id = '22222222-2222-2222-2222-222222222222' THEN '/uploads/rooms/sala-02.jpg'
    ELSE '/uploads/rooms/sala-03.jpg'
END
WHERE imagem_sala_url IS NULL;

UPDATE salas
SET mapa_url = CASE
    WHEN id = '11111111-1111-1111-1111-111111111111' THEN 'https://maps.google.com/?q=Sala+01'
    WHEN id = '22222222-2222-2222-2222-222222222222' THEN 'https://maps.google.com/?q=Sala+02'
    ELSE 'https://maps.google.com/?q=Sala+03'
END
WHERE mapa_url IS NULL;

ALTER TABLE salas
MODIFY COLUMN imagem_sala_url VARCHAR(255) NOT NULL;

CREATE TABLE recursos (
    id CHAR(36) NOT NULL PRIMARY KEY,
    sala_id CHAR(36) NOT NULL,
    nome VARCHAR(100) NOT NULL,
    quantidade INT NOT NULL,
    valor DECIMAL(10, 2) NOT NULL,
    CONSTRAINT fk_recursos_sala FOREIGN KEY (sala_id) REFERENCES salas(id) ON DELETE CASCADE
);

CREATE INDEX idx_recursos_sala_id ON recursos (sala_id);

INSERT INTO recursos (id, sala_id, nome, quantidade, valor)
VALUES
    ('44444444-4444-4444-4444-444444444441', '11111111-1111-1111-1111-111111111111', 'Cafe', 2, 15.00),
    ('44444444-4444-4444-4444-444444444442', '11111111-1111-1111-1111-111111111111', 'Projetor', 1, 60.00),
    ('44444444-4444-4444-4444-444444444443', '22222222-2222-2222-2222-222222222222', 'TV', 1, 80.00),
    ('44444444-4444-4444-4444-444444444444', '33333333-3333-3333-3333-333333333333', 'Lanche', 10, 25.00);
