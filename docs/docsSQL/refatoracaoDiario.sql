ALTER TABLE consumo
ADD COLUMN dia_semana VARCHAR(10)
CHECK (dia_semana IN (
    'SEGUNDA',
    'TERCA',
    'QUARTA',
    'QUINTA',
    'SEXTA',
    'SABADO',
    'DOMINGO'
));
