INSERT INTO usuarios (id, nome, email, senha, telefone, tipo, documento)
SELECT 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Dono Seed 1', 'seed-dono1@cohub.com', '$2a$10$7bY1m4QvG6s9f7vM8xW7hu8vVofM8JrIoYNewc19hXtOD87mpy4Vq', '31999990001', 'Dono', '90000000001'
WHERE NOT EXISTS (
    SELECT 1 FROM usuarios WHERE id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
);

INSERT INTO usuarios (id, nome, email, senha, telefone, tipo, documento)
SELECT 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Dono Seed 2', 'seed-dono2@cohub.com', '$2a$10$7bY1m4QvG6s9f7vM8xW7hu8vVofM8JrIoYNewc19hXtOD87mpy4Vq', '31999990002', 'Dono', '90000000002'
WHERE NOT EXISTS (
    SELECT 1 FROM usuarios WHERE id = 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
);

ALTER TABLE salas ADD COLUMN dono_id CHAR(36);

UPDATE salas
SET dono_id = CASE
    WHEN id IN ('11111111-1111-1111-1111-111111111111', '33333333-3333-3333-3333-333333333333')
        THEN 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
    ELSE 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb'
END
WHERE dono_id IS NULL;

ALTER TABLE salas MODIFY COLUMN dono_id CHAR(36) NOT NULL;

ALTER TABLE salas
ADD CONSTRAINT fk_salas_dono
FOREIGN KEY (dono_id) REFERENCES usuarios(id);

CREATE INDEX idx_salas_dono_id ON salas (dono_id);
