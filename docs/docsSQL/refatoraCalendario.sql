ALTER TABLE calendario
ADD COLUMN status VARCHAR(20)
NOT NULL DEFAULT 'disponível'
CHECK (status IN ('disponível', 'indisponível'));