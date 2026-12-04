-- Ajustes pedidos para a V2 da landing:
-- 1. Faixa "V1 ESTRUTURAL" desligada (continua editável no painel, em Configurações).
-- 2. Valores PROVISÓRIOS na prestação de contas, só se ninguém tiver publicado dados reais pelo painel.
--    Substitua pelos valores reais em /admin/progresso antes de divulgar a página.
-- 3. Fotos do carrossel da prestação de contas (substitui o muro de 12 partes).

UPDATE site_settings SET show_status_bar = false, updated_at = now() WHERE id = 1;

UPDATE campaign_progress
   SET published = true, total_raised_cents = 48735000, payments_count = 1248, update_frequency = 'Semanal', updated_at = now()
 WHERE id = 1 AND published = false AND total_raised_cents IS NULL AND payments_count IS NULL;

CREATE TABLE carousel_photos (
  slot        smallint PRIMARY KEY CHECK (slot BETWEEN 1 AND 10),
  mime_type   text NOT NULL CHECK (mime_type IN ('image/jpeg', 'image/png', 'image/webp')),
  data        bytea NOT NULL,
  size_bytes  integer NOT NULL,
  sha256      text NOT NULL,
  alt_text    text NOT NULL,
  updated_at  timestamptz NOT NULL DEFAULT now(),
  updated_by  uuid REFERENCES admin_users (id) ON DELETE SET NULL
);
