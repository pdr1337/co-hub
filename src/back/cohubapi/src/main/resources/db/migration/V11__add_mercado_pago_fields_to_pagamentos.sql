ALTER TABLE pagamentos
    ADD COLUMN status_detail VARCHAR(120) NULL,
    ADD COLUMN mercado_pago_payment_id VARCHAR(40) NULL,
    ADD COLUMN payment_method_id VARCHAR(50) NULL,
    ADD COLUMN payment_type_id VARCHAR(50) NULL,
    ADD COLUMN pix_qr_code TEXT NULL,
    ADD COLUMN pix_qr_code_base64 LONGTEXT NULL;
