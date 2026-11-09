--As principais mudanças lógias que eu fiz foram em relação ás restrições,
--medidas corporais, consumo e alimento. Vou descrever essas mudanças com mais 
--detalhamento em cada uma das tabelas.
--Além disso, fiz algumas mudanças de sintaxe.

CREATE TABLE usuario (
    uuid UUID PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    senha_hash VARCHAR(255) NOT NULL,
    telefone VARCHAR(20),
    foto TEXT
);

CREATE TABLE nutricionista (
    uuid UUID PRIMARY KEY REFERENCES usuario(uuid) ON DELETE CASCADE,
    crn VARCHAR(20) NOT NULL UNIQUE
);

CREATE TABLE paciente (
    uuid UUID PRIMARY KEY REFERENCES usuario(uuid) ON DELETE CASCADE,
    uuid_nutricionista UUID NOT NULL REFERENCES nutricionista(uuid),
    meta TEXT,
    UNIQUE (uuid, uuid_nutricionista)
);

CREATE TABLE especialidade_nutricionista (
    uuid_nutricionista UUID NOT NULL REFERENCES nutricionista(uuid) ON DELETE CASCADE,
    especialidade VARCHAR(100) NOT NULL,
    PRIMARY KEY (uuid_nutricionista, especialidade)
);
--agora a mdeição corporal armazena o progresso de cada paciente
CREATE TABLE medicao_corporal (
    id_medicao BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    uuid_paciente UUID NOT NULL REFERENCES paciente(uuid) ON DELETE CASCADE,
    data_medicao DATE NOT NULL,
    peso_kg NUMERIC(6,2) CHECK (peso_kg > 0),
    altura_cm NUMERIC(5,2) CHECK (altura_cm > 0),
    cintura_cm NUMERIC(5,2) CHECK (cintura_cm > 0),
    quadril_cm NUMERIC(5,2) CHECK (quadril_cm > 0),
    CHECK (num_nonnulls(peso_kg, altura_cm, cintura_cm, quadril_cm) > 0)
);

-- Responsável pode ser cadastrado sem conta no aplicativo
CREATE TABLE responsavel (
    id_responsavel BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(255),
    telefone VARCHAR(20),
    documento VARCHAR(30)
);
--Conta de um usuário que também é paciente
CREATE TABLE paciente_responsavel (
    uuid_paciente UUID NOT NULL REFERENCES paciente(uuid) ON DELETE CASCADE,
    id_responsavel BIGINT NOT NULL REFERENCES responsavel(id_responsavel),
    parentesco VARCHAR(50) NOT NULL,
    PRIMARY KEY (uuid_paciente, id_responsavel)
);

-- Cadastro de restrições; texto livre complementar fica em observacao.
--Uma entidade em que a restrição fica soemente na descrição textual dificultaria o relacio
--namento com os alimentos.
CREATE TABLE restricao (
    id_restricao BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    tipo VARCHAR(30) NOT NULL CHECK (tipo IN ('ALERGIA', 'INTOLERANCIA', 'CONDICAO', 'PREFERENCIA', 'OUTRA')),
    descricao TEXT,
    UNIQUE (nome, tipo)
);

CREATE TABLE paciente_restricao (
    uuid_paciente UUID NOT NULL REFERENCES paciente(uuid) ON DELETE CASCADE,
    id_restricao BIGINT NOT NULL REFERENCES restricao(id_restricao),
    observacao TEXT,
    PRIMARY KEY (uuid_paciente, id_restricao)
);

-- Cada código da TACO identifica o alimento importado
-- NULL distingue dado não informado de valor medido igual a zero
CREATE TABLE alimento (
    id_alimento INTEGER PRIMARY KEY,
    descricao TEXT NOT NULL,
    categoria VARCHAR(150),
    energia_kcal NUMERIC(10,3) CHECK (energia_kcal >= 0),
    proteina_g NUMERIC(10,3) CHECK (proteina_g >= 0),
    lipidios_g NUMERIC(10,3) CHECK (lipidios_g >= 0),
    carboidratos_g NUMERIC(10,3) CHECK (carboidratos_g >= 0),
    fibra_g NUMERIC(10,3) CHECK (fibra_g >= 0),
    umidade_g NUMERIC(10,3) CHECK (umidade_g >= 0)
);

-- A TACO não fornece, sozinha, classificação completa para alergênicos.
--Essa entidade servirá como referência para quais alimentos são restritivos
CREATE TABLE restricao_alimento (
    id_restricao BIGINT NOT NULL REFERENCES restricao(id_restricao) ON DELETE CASCADE,
    id_alimento INTEGER NOT NULL REFERENCES alimento(id_alimento) ON DELETE CASCADE,
    PRIMARY KEY (id_restricao, id_alimento)
);

CREATE TABLE dieta (
    id_dieta BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    uuid_paciente UUID NOT NULL,
    uuid_nutricionista UUID NOT NULL,
    FOREIGN KEY (uuid_paciente, uuid_nutricionista)
        REFERENCES paciente(uuid, uuid_nutricionista)
);

CREATE TABLE refeicao (
    id_refeicao BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_dieta BIGINT NOT NULL REFERENCES dieta(id_dieta) ON DELETE CASCADE,
    tipo_refeicao VARCHAR(50) NOT NULL,
    horario_inicio TIME NOT NULL,
    horario_fim TIME,
    local VARCHAR(100),
    CHECK (horario_fim IS NULL OR horario_fim > horario_inicio)
);

CREATE TABLE item_alimentar (
    id_refeicao BIGINT NOT NULL REFERENCES refeicao(id_refeicao) ON DELETE CASCADE,
    id_alimento INTEGER NOT NULL REFERENCES alimento(id_alimento),
    quantidade_g NUMERIC(10,2) NOT NULL CHECK (quantidade_g > 0),
    PRIMARY KEY (id_refeicao, id_alimento)
);

--não faz sentido duas refeições serem consumidas no mesmo horário
CREATE TABLE consumo (
    id_consumo BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    id_refeicao BIGINT NOT NULL REFERENCES refeicao(id_refeicao),
    data_consumo DATE NOT NULL,
    horario TIME,
    UNIQUE (id_refeicao, data_consumo)
);

CREATE TABLE item_consumido (
    id_consumo BIGINT NOT NULL REFERENCES consumo(id_consumo) ON DELETE CASCADE,
    id_alimento INTEGER NOT NULL REFERENCES alimento(id_alimento),
    quantidade_g NUMERIC(10,2) NOT NULL CHECK (quantidade_g > 0),
    PRIMARY KEY (id_consumo, id_alimento)
);

CREATE TABLE consulta (
    id_consulta BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    data_consulta DATE NOT NULL,
    horario_inicio TIME NOT NULL,
    horario_fim TIME NOT NULL,
    local VARCHAR(100) NOT NULL,
    uuid_paciente UUID NOT NULL,
    uuid_nutricionista UUID NOT NULL,
    id_responsavel BIGINT,
    CHECK (horario_fim > horario_inicio),
    FOREIGN KEY (uuid_paciente, uuid_nutricionista)
        REFERENCES paciente(uuid, uuid_nutricionista),
    FOREIGN KEY (uuid_paciente, id_responsavel)
        REFERENCES paciente_responsavel(uuid_paciente, id_responsavel)
);

CREATE TABLE documento (
    id_documento BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    nome VARCHAR(255) NOT NULL,
    tipo VARCHAR(50),
    arquivo_url TEXT NOT NULL,
    uuid_usuario UUID NOT NULL REFERENCES usuario(uuid) ON DELETE CASCADE
);
