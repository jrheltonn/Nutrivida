SELECT
    conrelid::regclass AS tabela,
    conname AS nome_restricao,
    pg_get_constraintdef(oid) AS definicao
FROM pg_constraint
WHERE conrelid IN (
    'dieta'::regclass,
    'dia_dieta'::regclass,
    'refeicao'::regclass,
    'unidade_refeicao'::regclass,
    'consumo'::regclass
)
ORDER BY tabela, nome_restricao;

SELECT
    pg_get_constraintdef(oid)
FROM pg_constraint
WHERE conname = 'refeicao_tipo_check';

BEGIN;

-- 1. REMOVER TEMPORARIAMENTE AS FKs

ALTER TABLE public.dia_dieta
DROP CONSTRAINT dias_semana_dieta_id_fkey;

ALTER TABLE public.refeicao
DROP CONSTRAINT refeicao_dia_dieta_id_fkey;


-- 2. ALTERAR A CHAVE PRIMÁRIA DE DIETA

ALTER TABLE public.dieta
ALTER COLUMN id DROP IDENTITY IF EXISTS;

ALTER TABLE public.dieta
ALTER COLUMN id DROP DEFAULT;

ALTER TABLE public.dieta
ALTER COLUMN id TYPE UUID
USING gen_random_uuid();

ALTER TABLE public.dieta
ALTER COLUMN id SET DEFAULT gen_random_uuid();


-- 3. ALTERAR A TABELA DIA_DIETA


ALTER TABLE public.dia_dieta
ALTER COLUMN id DROP IDENTITY IF EXISTS;

ALTER TABLE public.dia_dieta
ALTER COLUMN id DROP DEFAULT;

ALTER TABLE public.dia_dieta
ALTER COLUMN id TYPE UUID
USING gen_random_uuid();

ALTER TABLE public.dia_dieta
ALTER COLUMN id SET DEFAULT gen_random_uuid();


-- Converter a FK dieta_id

ALTER TABLE public.dia_dieta
ALTER COLUMN dieta_id DROP DEFAULT;

ALTER TABLE public.dia_dieta
ALTER COLUMN dieta_id TYPE UUID
USING NULL::UUID;


-- 4. ALTERAR A FK DA TABELA REFEICAO


ALTER TABLE public.refeicao
ALTER COLUMN dia_dieta_id DROP DEFAULT;

ALTER TABLE public.refeicao
ALTER COLUMN dia_dieta_id TYPE UUID
USING NULL::UUID;

-- 5. RECRIAR AS FKs

ALTER TABLE public.dia_dieta
ADD CONSTRAINT dias_semana_dieta_id_fkey
FOREIGN KEY (dieta_id)
REFERENCES public.dieta(id)
ON DELETE CASCADE;


ALTER TABLE public.refeicao
ADD CONSTRAINT refeicao_dia_dieta_id_fkey
FOREIGN KEY (dia_dieta_id)
REFERENCES public.dia_dieta(id)
ON DELETE CASCADE;


COMMIT;