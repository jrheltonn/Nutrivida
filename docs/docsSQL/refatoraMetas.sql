ALTER TABLE public.paciente
    ADD COLUMN meta_carboidrato NUMERIC(7,2)
        CHECK (meta_carboidrato > 0),

    ADD COLUMN meta_proteina NUMERIC(7,2)
        CHECK (meta_proteina > 0),

    ADD COLUMN meta_calorias NUMERIC(7,2)
        CHECK (meta_calorias > 0),

    ADD COLUMN meta_gordura NUMERIC(7,2)
        CHECK (meta_gordura > 0),

    ADD COLUMN meta_hidratacao NUMERIC(5,3)
        CHECK (meta_hidratacao > 0);