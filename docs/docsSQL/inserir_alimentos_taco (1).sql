-- PostgreSQL. Fonte: TACO 4a edicao, Tabela 1, paginas impressas 26-65.
-- 597 alimentos; composicao por 100 g de parte comestivel.
-- Pressupoe alimento(id_alimento, descricao, umidade_g, energia_kcal, proteina_g,
-- lipidios_g, carboidratos_g, fibra_g) e colunas do ALTER TABLE anterior.
-- energia_kcal = kcal; energia_kj = kJ; umidade_g = %; macros/fibra/cinzas = g;
-- retinol/re/rae = microgramas; demais nutrientes = mg.
-- NA (nao aplicavel), Tr (traco), branco (analise nao solicitada) e
-- * (analise em reavaliacao) viram NULL: nunca sao convertidos para zero.
-- Os marcadores originais constam nos comentarios de cada registro.
-- As tabelas 2 (acidos graxos) e 3 (aminoacidos) nao integram este esquema.
-- Nao executar sobre IDs preexistentes: os IDs abaixo sao os numeros da TACO.
-- INSERT comum: conflito de PK causa erro e permite rollback, sem sobrescrever.
BEGIN;
ALTER TABLE alimento
 ADD COLUMN IF NOT EXISTS energia_kj DECIMAL(10,2),
 ADD COLUMN IF NOT EXISTS colesterol DECIMAL(10,2),
 ADD COLUMN IF NOT EXISTS re DECIMAL(10,2),
 ADD COLUMN IF NOT EXISTS rae DECIMAL(10,2);
COMMIT;

-- Execute o bloco 0 (ALTER TABLE acima) uma vez, antes dos demais.
-- Cada bloco abaixo e independente: selecione de BEGIN ate COMMIT.
-- Se uma transacao falhar, execute ROLLBACK antes de tentar novamente.

-- BLOCO 01: alimentos 1 a 50
BEGIN;
INSERT INTO alimento (id_alimento, descricao, umidade_g, energia_kcal, energia_kj, proteina_g, lipidios_g, colesterol, carboidratos_g, fibra_g, cinzas, calcio, magnesio, manganes, fosforo, ferro, sodio, potassio, cobre, zinco, retinol, re, rae, tiamina, riboflavina, piridoxina, niacina, vitamina_c) VALUES
-- TACO 1: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c=''
(1, 'Arroz, integral, cozido', 70.1, 124, 517, 2.6, 1.0, NULL, 25.8, 2.7, 0.5, 5, 59, 0.63, 106, 0.3, 1, 75, 0.02, 0.7, NULL, NULL, NULL, 0.08, NULL, 0.08, NULL, NULL),
-- TACO 2: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', vitamina_c=''
(2, 'Arroz, integral, cru', 12.2, 360, 1505, 7.3, 1.9, NULL, 77.5, 4.8, 1.2, 8, 110, 2.99, 251, 0.9, 2, 173, 0.07, 1.4, NULL, NULL, NULL, 0.26, NULL, 0.18, 4.18, NULL),
-- TACO 3: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(3, 'Arroz, tipo 1, cozido', 69.1, 128, 537, 2.5, 0.2, NULL, 28.1, 1.6, 0.1, 4, 2, 0.30, 18, 0.1, 1, 15, 0.02, 0.5, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 4: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', vitamina_c=''
(4, 'Arroz, tipo 1, cru', 13.2, 358, 1497, 7.2, 0.3, NULL, 78.8, 1.6, 0.5, 4, 30, 1.03, 104, 0.7, 1, 62, 0.11, 1.2, NULL, NULL, NULL, 0.16, NULL, 0.07, 1.12, NULL),
-- TACO 5: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(5, 'Arroz, tipo 2, cozido', 68.7, 130, 544, 2.6, 0.4, NULL, 28.2, 1.1, 0.1, 3, 6, 0.37, 22, 0.1, 2, 20, 0.04, 0.5, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 6: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', vitamina_c=''
(6, 'Arroz, tipo 2, cru', 13.2, 358, 1498, 7.2, 0.3, NULL, 78.9, 1.7, 0.4, 5, 29, 0.83, 82, 0.6, 1, 57, 0.05, 1.3, NULL, NULL, NULL, 0.16, NULL, 0.05, 0.92, NULL),
-- TACO 7: colesterol='NA', retinol='NA', re='', rae='', piridoxina='Tr'
(7, 'Aveia, flocos, crua', 9.1, 394, 1648, 13.9, 8.5, NULL, 66.6, 9.1, 1.8, 48, 119, 1.89, 153, 4.4, 5, 336, 0.44, 2.6, NULL, NULL, NULL, 0.55, 0.03, NULL, 4.47, 1.4),
-- TACO 8: colesterol='NA', retinol='NA', re='', rae=''
(8, 'Biscoito, doce, maisena', 3.2, 443, 1853, 8.1, 12.0, NULL, 75.2, 2.1, 1.5, 54, 37, 0.78, 166, 1.8, 352, 142, 0.17, 1.0, NULL, NULL, NULL, 1.01, 0.42, 0.23, 3.91, 6.2),
-- TACO 9: colesterol='Tr', retinol='Tr', re='', rae=''
(9, 'Biscoito, doce, recheado com chocolate', 2.2, 472, 1974, 6.4, 19.6, NULL, 70.5, 3.0, 1.3, 27, 48, 0.59, 139, 2.3, 239, 232, 0.27, 1.0, NULL, NULL, NULL, 0.32, 0.39, 0.46, 2.52, 3.5),
-- TACO 10: colesterol='Tr', retinol='Tr', re='', rae='', vitamina_c='Tr'
(10, 'Biscoito, doce, recheado com morango', 2.7, 471, 1971, 5.7, 19.6, NULL, 71.0, 1.5, 1.0, 36, 27, 0.66, 138, 1.5, 230, 113, 0.13, 0.7, NULL, NULL, NULL, 0.90, 0.42, 0.21, 1.50, NULL),
-- TACO 11: colesterol='Tr', retinol='Tr', re='', rae='', vitamina_c='Tr'
(11, 'Biscoito, doce, wafer, recheado de chocolate', 1.2, 502, 2102, 5.6, 24.7, NULL, 67.5, 1.8, 1.1, 23, 48, 0.44, 124, 2.4, 137, 240, 0.26, 0.9, NULL, NULL, NULL, 0.37, 0.03, 0.30, 1.12, NULL),
-- TACO 12: retinol='Tr', re='', rae='', riboflavina='Tr', vitamina_c=''
(12, 'Biscoito, doce, wafer, recheado de morango', 1.2, 513, 2148, 4.5, 26.4, 1, 67.4, 0.8, 0.6, 14, 19, 0.28, 73, 1.1, 120, 75, 0.08, 0.5, NULL, NULL, NULL, 0.36, NULL, 0.94, 0.37, NULL),
-- TACO 13: colesterol='NA', retinol='NA', re='', rae='', vitamina_c=''
(13, 'Biscoito, salgado, cream cracker', 4.1, 432, 1806, 10.1, 14.4, NULL, 68.7, 2.5, 2.7, 20, 40, 0.69, 148, 2.2, 854, 181, 0.18, 1.1, NULL, NULL, NULL, 0.71, 0.13, 0.17, 7.14, NULL),
-- TACO 14: colesterol='Tr', retinol='NA', re='', rae='', riboflavina='Tr', vitamina_c='Tr'
(14, 'Bolo, mistura para', 1.0, 419, 1752, 6.2, 6.1, NULL, 84.7, 1.7, 2.0, 59, 28, 0.46, 333, 1.2, 463, 75, 0.15, 0.6, NULL, NULL, NULL, 0.18, NULL, 1.50, 1.52, NULL),
-- TACO 15: retinol='Tr', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(15, 'Bolo, pronto, aipim', 34.1, 324, 1355, 4.4, 12.7, 73, 47.9, 0.7, 0.8, 85, 10, 0.11, 122, 0.5, 111, 135, 0.05, 0.4, NULL, NULL, NULL, 0.13, 0.07, NULL, NULL, NULL),
-- TACO 16: retinol='Tr', re='', rae='', niacina='Tr', vitamina_c='Tr'
(16, 'Bolo, pronto, chocolate', 19.3, 410, 1715, 6.2, 18.5, 77, 54.7, 1.4, 1.3, 75, 28, 0.38, 197, 2.1, 283, 212, 0.05, 0.7, NULL, NULL, NULL, 0.13, 0.09, 0.05, NULL, NULL),
-- TACO 17: retinol='Tr', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(17, 'Bolo, pronto, coco', 29.3, 333, 1395, 5.7, 11.3, 63, 52.3, 1.1, 1.4, 57, 16, 0.40, 303, 0.8, 190, 143, 0.09, 0.7, NULL, NULL, NULL, 0.15, 0.06, NULL, NULL, NULL),
-- TACO 18: re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(18, 'Bolo, pronto, milho', 36.7, 311, 1303, 4.8, 12.4, 82, 45.1, 0.7, 1.0, 83, 10, 0.11, 128, 0.7, 134, 118, 0.04, 0.4, 57, NULL, NULL, 0.11, 0.05, NULL, NULL, NULL),
-- TACO 19: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(19, 'Canjica, branca, crua', 13.6, 358, 1496, 7.2, 1.0, NULL, 78.1, 5.5, 0.2, 2, 12, 0.09, 48, 0.3, 1, 93, 0.05, 0.4, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 20: retinol='Tr', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(20, 'Canjica, com leite integral', 72.5, 112, 471, 2.4, 1.2, 1, 23.6, 1.2, 0.3, 43, 6, 0.02, 41, 0.1, 28, 70, 0.03, 0.3, NULL, NULL, NULL, NULL, 0.04, NULL, NULL, NULL),
-- TACO 21: colesterol='NA', manganes='Tr', cobre='Tr', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(21, 'Cereais, milho, flocos, com sal', 9.3, 370, 1546, 7.3, 1.6, NULL, 80.8, 5.3, 1.0, 2, 20, NULL, 91, 0.5, 272, 69, NULL, 0.6, NULL, NULL, NULL, 0.12, NULL, 0.06, NULL, NULL),
-- TACO 22: colesterol='NA', manganes='Tr', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(22, 'Cereais, milho, flocos, sem sal', 11.2, 363, 1520, 6.9, 1.2, NULL, 80.4, 1.8, 0.3, 2, 17, NULL, 58, 1.7, 31, 29, 0.24, 0.3, NULL, NULL, NULL, 0.05, NULL, 0.04, NULL, NULL),
-- TACO 23: colesterol='NA', re='', rae=''
(23, 'Cereais, mingau, milho, infantil', 4.7, 394, 1650, 6.4, 1.1, NULL, 87.3, 3.2, 0.5, 219, 16, 0.11, 169, 3.0, 399, 82, 0.04, 0.4, 21, NULL, NULL, 3.72, 0.47, 5.08, 24.16, 109.4),
-- TACO 24: colesterol='NA', retinol='Tr', re='', rae=''
(24, 'Cereais, mistura para vitamina, trigo, cevada e aveia', 4.4, 381, 1595, 8.9, 2.1, NULL, 81.6, 5.0, 3.0, 584, 72, 2.28, 515, 12.6, 1163, 244, 0.21, 2.0, NULL, NULL, NULL, 0.76, 0.88, 1.49, 7.46, 13.1),
-- TACO 25: colesterol='NA', retinol='NA'
(25, 'Cereal matinal, milho', 5.5, 365, 1529, 7.2, 1.0, NULL, 83.8, 4.1, 2.5, 143, 11, 0.06, 101, 3.1, 655, 83, 0.06, 7.6, NULL, 31, 15, 0.76, 1.02, 2.25, 11.04, 17.3),
-- TACO 26: colesterol='NA', retinol='NA'
(26, 'Cereal matinal, milho, açúcar', 4.3, 377, 1576, 4.7, 0.7, NULL, 88.8, 2.1, 1.5, 56, 8, 0.13, 43, 3.9, 405, 52, 0.04, 8.5, NULL, 31, 15, 0.73, 1.11, 0.79, 10.13, 14.6),
-- TACO 27: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(27, 'Creme de arroz, pó', 7.3, 386, 1615, 7.0, 1.2, NULL, 83.9, 1.1, 0.5, 7, 51, 1.24, 153, 0.6, 1, 115, 0.04, 1.9, NULL, NULL, NULL, 0.22, NULL, 0.05, NULL, NULL),
-- TACO 28: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(28, 'Creme de milho, pó', 5.7, 333, 1393, 4.8, 1.6, NULL, 86.1, 3.7, 1.7, 323, 30, 0.20, 303, 4.3, 594, 166, 0.04, 0.8, NULL, NULL, NULL, 0.74, NULL, 2.05, NULL, 96.3),
-- TACO 29: piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(29, 'Curau, milho verde', 81.6, 78, 328, 2.4, 1.6, 5, 13.9, 0.5, 0.5, 53, 16, 0.06, 75, 0.4, 21, 162, 0.03, 0.4, 12, 20, 16, 0.04, 0.07, NULL, NULL, NULL),
-- TACO 30: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(30, 'Curau, milho verde, mistura para', 3.9, 402, 1683, 2.2, 13.4, NULL, 79.8, 2.5, 0.7, 31, 9, 0.05, 45, 0.9, 223, 55, 0.03, 0.2, NULL, NULL, NULL, 0.13, NULL, NULL, NULL, NULL),
-- TACO 31: colesterol='NA', cobre='Tr', retinol='NA', re='', rae='', riboflavina='Tr'
(31, 'Farinha, de arroz, enriquecida', 12.7, 363, 1519, 1.3, 0.3, NULL, 85.5, 0.6, 0.2, 1, 4, 0.04, 36, 31.4, 17, 13, NULL, 8.5, NULL, NULL, NULL, 3.23, NULL, 3.47, 24.42, 173.6),
-- TACO 32: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr', vitamina_c='Tr'
(32, 'Farinha, de centeio, integral', 10.8, 336, 1405, 12.5, 1.8, NULL, 73.3, 15.5, 1.7, 34, 120, 3.86, 340, 4.7, 41, 334, 0.56, 2.7, NULL, NULL, NULL, 0.29, 0.03, 0.08, NULL, NULL),
-- TACO 33: colesterol='NA', manganes='Tr', retinol='NA', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(33, 'Farinha, de milho, amarela', 11.8, 351, 1467, 7.2, 1.5, NULL, 79.1, 5.5, 0.5, 1, 31, NULL, 84, 2.3, 45, 58, 0.27, 0.6, NULL, 18, 9, 0.25, NULL, 0.25, NULL, NULL),
-- TACO 34: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(34, 'Farinha, de rosca', 9.8, 371, 1550, 11.4, 1.5, NULL, 75.8, 4.8, 1.6, 35, 57, 1.62, 195, 6.7, 333, 212, 0.26, 1.7, NULL, NULL, NULL, 0.25, NULL, 0.09, NULL, NULL),
-- TACO 35: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(35, 'Farinha, de trigo', 13.0, 360, 1508, 9.8, 1.4, NULL, 75.1, 2.3, 0.8, 18, 31, 0.46, 115, 1.0, 1, 151, 0.15, 0.8, NULL, NULL, NULL, 0.31, NULL, NULL, 0.89, NULL),
-- TACO 36: re='', rae=''
(36, 'Farinha, láctea, de cereais', 2.7, 415, 1736, 11.9, 5.8, 11, 77.8, 1.9, 1.9, 196, 58, 1.49, 296, 8.7, 125, 366, 0.19, 1.7, 492, NULL, NULL, 1.43, 1.13, 1.14, 9.50, 24.3),
-- TACO 37: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(37, 'Lasanha, massa fresca, cozida', 59.6, 164, 685, 5.8, 1.2, NULL, 32.5, 1.6, 0.9, 10, 4, 0.20, 42, 1.2, 207, 54, 0.07, 0.4, NULL, NULL, NULL, 0.04, NULL, NULL, 3.96, NULL),
-- TACO 38: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(38, 'Lasanha, massa fresca, crua', 45.0, 220, 922, 7.0, 1.3, NULL, 45.1, 1.6, 1.6, 17, 13, 0.34, 82, 1.9, 667, 137, 0.10, 0.8, NULL, NULL, NULL, 0.08, NULL, NULL, NULL, NULL),
-- TACO 39: colesterol='NA', retinol='NA', re='', rae='', vitamina_c='Tr'
(39, 'Macarrão, instantâneo', 6.0, 436, 1824, 8.8, 17.2, NULL, 62.4, 5.6, 5.6, 18, 19, 0.25, 112, 0.8, 1516, 148, 0.10, 0.5, NULL, NULL, NULL, 1.18, 0.04, 0.53, 9.37, NULL),
-- TACO 40: colesterol='NA', retinol='NA', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(40, 'Macarrão, trigo, cru', 10.2, 371, 1553, 10.0, 1.3, NULL, 77.9, 2.9, 0.5, 17, 28, 0.53, 100, 0.9, 7, 147, 0.15, 0.8, NULL, NULL, NULL, 0.18, 0.02, NULL, 3.57, NULL),
-- TACO 41: magnesio='Tr', retinol='Tr', re='', rae='', vitamina_c='Tr'
(41, 'Macarrão, trigo, cru, com ovos', 10.6, 371, 1550, 10.3, 2.0, 18, 76.6, 2.3, 0.5, 19, NULL, 0.40, 118, 0.9, 15, 134, 0.14, 0.8, NULL, NULL, NULL, 0.11, 0.05, 0.03, 4.37, NULL),
-- TACO 42: lipidios_g='Tr', colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(42, 'Milho, amido, cru', 12.2, 361, 1512, 0.6, NULL, NULL, 87.1, 0.7, 0.1, 1, 3, 0.02, 13, 0.1, 8, 9, 0.02, 0.1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 43: colesterol='NA', sodio='Tr', retinol='NA', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(43, 'Milho, fubá, cru', 11.5, 353, 1479, 7.2, 1.9, NULL, 78.9, 4.7, 0.6, 3, 41, 0.34, 108, 0.9, NULL, 168, 0.08, 1.1, NULL, 26, 13, 0.25, NULL, NULL, 0.75, NULL),
-- TACO 44: colesterol='NA', retinol='NA', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(44, 'Milho, verde, cru', 63.5, 138, 578, 6.6, 0.6, NULL, 28.6, 3.9, 0.7, 2, 33, 0.12, 113, 0.4, 1, 185, 0.05, 0.5, NULL, 32, 16, 0.30, NULL, 0.04, NULL, NULL),
-- TACO 45: colesterol='NA', retinol='NA', tiamina='Tr', piridoxina='Tr'
(45, 'Milho, verde, enlatado, drenado', 76.2, 98, 408, 3.2, 2.4, NULL, 17.1, 4.6, 1.1, 2, 20, 0.09, 61, 0.6, 260, 162, 0.05, 0.5, NULL, 48, 24, NULL, 0.05, NULL, 3.74, 1.7),
-- TACO 46: colesterol='NA', manganes='Tr', potassio='Tr', cobre='Tr', re='', rae='', riboflavina='Tr', vitamina_c='Tr'
(46, 'Mingau tradicional, pó', 8.1, 373, 1562, 0.6, 0.4, NULL, 89.3, 0.9, 1.6, 522, 4, NULL, 273, 42.0, 15, NULL, NULL, 15.2, 1533, NULL, NULL, 3.41, NULL, 3.11, 19.39, NULL),
-- TACO 47: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(47, 'Pamonha, barra para cozimento, pré-cozida', 61.3, 171, 716, 2.6, 4.8, NULL, 30.7, 2.4, 0.6, 4, 15, 0.12, 55, 0.4, 132, 125, 0.03, 0.4, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 48: colesterol='Tr', retinol='Tr', re='', rae='', niacina='Tr', vitamina_c='Tr'
(48, 'Pão, aveia, forma', 19.9, 343, 1435, 12.4, 5.7, NULL, 59.6, 6.0, 2.5, 109, 57, 1.08, 182, 4.7, 606, 210, 0.14, 1.7, NULL, NULL, NULL, 0.09, 0.03, 0.08, NULL, NULL),
-- TACO 49: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr', vitamina_c='Tr'
(49, 'Pão, de soja', 26.0, 309, 1292, 11.3, 3.6, NULL, 56.5, 5.7, 2.5, 90, 48, 0.57, 153, 3.3, 663, 296, 0.16, 1.5, NULL, NULL, NULL, 0.07, 0.04, 0.79, NULL, NULL),
-- TACO 50: colesterol='NA', retinol='NA', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(50, 'Pão, glúten, forma', 40.7, 253, 1059, 12.0, 2.7, NULL, 44.1, 2.5, 0.5, 156, 24, 0.51, 105, 5.7, 22, 65, 0.06, 1.3, NULL, NULL, NULL, 0.04, 0.03, NULL, NULL, NULL);
COMMIT;


-- BLOCO 02: alimentos 51 a 100 
BEGIN;
INSERT INTO alimento (id_alimento, descricao, umidade_g, energia_kcal, energia_kj, proteina_g, lipidios_g, colesterol, carboidratos_g, fibra_g, cinzas, calcio, magnesio, manganes, fosforo, ferro, sodio, potassio, cobre, zinco, retinol, re, rae, tiamina, riboflavina, piridoxina, niacina, vitamina_c) VALUES
-- TACO 51: retinol='Tr', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(51, 'Pão, milho, forma', 30.4, 292, 1222, 8.3, 3.1, 6, 56.4, 4.3, 1.8, 78, 29, 0.37, 110, 3.0, 507, 89, 0.10, 0.8, NULL, NULL, NULL, 0.08, NULL, 0.08, NULL, NULL),
-- TACO 52: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr', vitamina_c='Tr'
(52, 'Pão, trigo, forma, integral', 34.7, 253, 1059, 9.4, 3.7, NULL, 49.9, 6.9, 2.3, 132, 60, 1.62, 193, 3.0, 506, 163, 0.15, 1.6, NULL, NULL, NULL, 0.08, 0.04, 0.15, NULL, NULL),
-- TACO 53: colesterol='NA', re='', rae='', vitamina_c=''
(53, 'Pão, trigo, francês', 28.5, 300, 1254, 8.0, 3.1, NULL, 58.6, 2.3, 1.8, 16, 25, 0.46, 95, 1.0, 648, 142, 0.13, 0.8, 3, NULL, NULL, 0.39, 0.67, 0.60, 2.34, NULL),
-- TACO 54: cobre='Tr', retinol='Tr', re='', rae='', niacina='Tr', vitamina_c='Tr'
(54, 'Pão, trigo, sovado', 25.8, 311, 1301, 8.4, 2.8, 17, 61.5, 2.4, 1.5, 52, 22, 0.31, 101, 2.3, 431, 91, NULL, 2.7, NULL, NULL, NULL, 0.08, 0.04, 0.15, NULL, NULL),
-- TACO 55: retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(55, 'Pastel, de carne, cru', 34.4, 289, 1208, 10.7, 8.8, 18, 42.0, 1.0, 4.1, 17, 18, 0.34, 117, 2.0, 1309, 166, 0.11, 1.7, NULL, NULL, NULL, 0.06, 0.03, NULL, 1.58, NULL),
-- TACO 56: retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(56, 'Pastel, de carne, frito', 22.9, 388, 1625, 10.1, 20.1, 25, 43.8, 1.0, 3.1, 13, 14, 0.22, 90, 2.5, 1040, 156, 0.12, 1.2, NULL, NULL, NULL, 0.06, 0.05, NULL, 1.83, NULL),
-- TACO 57: retinol='Tr', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(57, 'Pastel, de queijo, cru', 31.3, 308, 1291, 9.9, 9.6, 14, 45.9, 1.1, 3.3, 155, 16, 0.24, 168, 1.0, 985, 103, 0.10, 1.0, NULL, NULL, NULL, 0.07, 0.03, NULL, NULL, NULL),
-- TACO 58: piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(58, 'Pastel, de queijo, frito', 17.5, 422, 1766, 8.7, 22.7, 15, 48.1, 0.9, 2.9, 126, 15, 0.20, 124, 1.3, 821, 124, 0.10, 0.8, 18, 18, 18, 0.09, 0.04, NULL, NULL, NULL),
-- TACO 59: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(59, 'Pastel, massa, crua', 27.1, 310, 1298, 6.9, 5.5, NULL, 57.4, 1.4, 3.2, 13, 14, 0.38, 73, 1.1, 1344, 167, 0.11, 0.6, NULL, NULL, NULL, 0.15, NULL, NULL, NULL, NULL),
-- TACO 60: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(60, 'Pastel, massa, frita', 1.0, 570, 2384, 6.0, 40.9, NULL, 49.3, 1.3, 2.8, 11, 13, 0.36, 62, 1.4, 1175, 143, 0.08, 0.5, NULL, NULL, NULL, 0.16, NULL, NULL, NULL, NULL),
-- TACO 61: colesterol='NA', retinol='NA', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(61, 'Pipoca, com óleo de soja, sem sal', 2.8, 448, 1876, 9.9, 15.9, NULL, 70.3, 14.3, 1.0, 3, 91, 0.65, 225, 1.2, 4, 256, 0.46, 2.0, NULL, NULL, NULL, 0.03, 0.03, NULL, NULL, NULL),
-- TACO 62: colesterol='NA', manganes='Tr', ferro='Tr', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(62, 'Polenta, pré-cozida', 72.7, 103, 430, 2.3, 0.3, NULL, 23.3, 2.4, 1.4, 1, 4, NULL, 17, NULL, 442, 100, 0.04, 0.1, NULL, NULL, NULL, 0.04, NULL, NULL, NULL, NULL),
-- TACO 63: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(63, 'Torrada, pão francês', 9.0, 377, 1579, 10.5, 3.3, NULL, 74.6, 3.4, 2.6, 19, 32, 0.55, 114, 1.2, 829, 189, 0.16, 0.9, NULL, NULL, NULL, 0.38, NULL, NULL, NULL, NULL),
-- TACO 64: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(64, 'Abóbora, cabotian, cozida', 86.4, 48, 201, 1.4, 0.7, NULL, 10.8, 2.5, 0.7, 8, 9, 0.26, 33, 0.3, 1, 199, 0.06, 0.3, NULL, NULL, NULL, 0.08, NULL, 0.07, NULL, 7.5),
-- TACO 65: colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(65, 'Abóbora, cabotian, crua', 88.5, 39, 161, 1.7, 0.5, NULL, 8.4, 2.2, 0.8, 18, 9, 0.11, 26, 0.4, NULL, 351, 0.06, 0.3, NULL, 446, 223, NULL, NULL, 0.10, NULL, 5.1),
-- TACO 66: lipidios_g='Tr', colesterol='NA', sodio='Tr', zinco='Tr', retinol='NA', riboflavina='Tr', niacina='Tr'
(66, 'Abóbora, menina brasileira, crua', 95.7, 14, 57, 0.6, NULL, NULL, 3.3, 1.2, 0.4, 9, 4, 0.01, 12, 0.2, NULL, 165, 0.02, NULL, NULL, 1108, 554, 0.07, NULL, 0.04, NULL, 1.5),
-- TACO 67: colesterol='NA', ferro='Tr', sodio='Tr', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(67, 'Abóbora, moranga, crua', 95.9, 12, 52, 1.0, 0.1, NULL, 2.7, 1.7, 0.4, 3, 2, 0.01, 8, NULL, NULL, 125, 0.05, 0.1, NULL, 278, 139, NULL, NULL, 0.06, NULL, 9.6),
-- TACO 68: colesterol='NA', retinol='NA', riboflavina='Tr', niacina='Tr'
(68, 'Abóbora, moranga, refogada', 92.5, 29, 121, 0.4, 0.8, NULL, 6.0, 1.5, 0.4, 19, 7, 0.02, 12, 0.1, 3, 183, 0.04, 0.1, NULL, 95, 48, 0.05, NULL, 0.05, NULL, 6.7),
-- TACO 69: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(69, 'Abobora, pescoço, crua', 92.5, 24, 102, 0.7, 0.1, NULL, 6.1, 2.3, 0.6, 9, 7, 0.07, 32, 0.3, 1, 264, 0.09, 0.2, NULL, NULL, NULL, NULL, NULL, 0.06, NULL, 2.1),
-- TACO 70: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(70, 'Abobrinha, italiana, cozida', 95.3, 15, 63, 1.1, 0.2, NULL, 3.0, 1.6, 0.4, 17, 17, 0.11, 22, 0.2, 1, 126, 0.01, 0.3, NULL, NULL, NULL, 0.05, NULL, 0.06, NULL, 2.1),
-- TACO 71: colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', niacina='Tr'
(71, 'Abobrinha, italiana, crua', 93.9, 19, 81, 1.1, 0.1, NULL, 4.3, 1.4, 0.6, 15, 20, 0.09, 32, 0.2, NULL, 253, 0.05, 0.2, NULL, 41, 20, NULL, 0.06, 0.03, NULL, 6.9),
-- TACO 72: colesterol='NA', retinol='NA', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(72, 'Abobrinha, italiana, refogada', 93.5, 24, 102, 1.1, 0.8, NULL, 4.2, 1.4, 0.4, 21, 13, 0.14, 32, 0.4, 2, 194, 0.02, 0.3, NULL, 42, 21, 0.04, NULL, NULL, NULL, 7.5),
-- TACO 73: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(73, 'Abobrinha, paulista, crua', 90.9, 31, 129, 0.6, 0.1, NULL, 7.9, 2.6, 0.5, 19, 9, 0.11, 33, 0.2, 1, 213, 0.10, 0.2, NULL, NULL, NULL, NULL, NULL, 0.03, NULL, 17.5),
-- TACO 74: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(74, 'Acelga, crua', 93.2, 21, 88, 1.4, 0.1, NULL, 4.6, 1.1, 0.6, 43, 10, 0.11, 40, 0.3, 1, 240, 0.10, 0.3, NULL, NULL, NULL, 0.04, NULL, 0.16, NULL, 22.6),
-- TACO 75: colesterol='NA', retinol='NA'
(75, 'Agrião, cru', 93.9, 17, 69, 2.7, 0.2, NULL, 2.3, 2.1, 0.9, 133, 18, 0.28, 51, 3.1, 7, 218, 0.10, 0.7, NULL, 458, 229, 0.11, 0.23, 0.09, 1.19, 60.1),
-- TACO 76: colesterol='NA', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(76, 'Aipo, cru', 93.8, 19, 80, 0.8, 0.1, NULL, 4.3, 1.0, 1.1, 65, 9, 0.18, 28, 0.7, 10, 274, 0.31, 0.1, NULL, 916, 458, NULL, NULL, 0.18, NULL, 5.9),
-- TACO 77: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(77, 'Alface, americana, crua', 97.2, 9, 37, 0.6, 0.1, NULL, 1.7, 1.0, 0.3, 14, 6, 0.12, 19, 0.3, 7, 136, 0.02, 0.2, NULL, NULL, NULL, 0.03, NULL, 0.04, NULL, 11.0),
-- TACO 78: colesterol='NA', retinol='NA', piridoxina='Tr'
(78, 'Alface, crespa, crua', 96.1, 11, 45, 1.3, 0.2, NULL, 1.7, 1.8, 0.7, 38, 11, 0.20, 26, 0.4, 3, 267, 0.03, 0.3, NULL, 234, 117, 0.11, 0.12, NULL, 1.09, 15.6),
-- TACO 79: colesterol='NA', retinol='NA'
(79, 'Alface, lisa, crua', 95.0, 14, 58, 1.7, 0.1, NULL, 2.4, 2.3, 0.8, 28, 9, 0.33, 26, 0.6, 4, 349, 0.03, 0.3, NULL, 368, 184, 0.09, 0.08, 0.07, 0.75, 21.4),
-- TACO 80: colesterol='NA', retinol='NA', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(80, 'Alface, roxa, crua', 95.7, 13, 53, 0.9, 0.2, NULL, 2.5, 2.0, 0.7, 34, 9, 0.12, 51, 2.5, 7, 308, 0.04, 0.2, NULL, 312, 156, NULL, NULL, NULL, NULL, 13.5),
-- TACO 81: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', niacina='Tr', vitamina_c='Tr'
(81, 'Alfavaca, crua', 90.2, 29, 122, 2.7, 0.5, NULL, 5.2, 4.1, 1.4, 258, 84, 0.15, 50, 1.3, 5, 261, 0.15, 0.7, NULL, NULL, NULL, NULL, 0.12, 0.56, NULL, NULL),
-- TACO 82: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='*'
(82, 'Alho, cru', 67.5, 113, 473, 7.0, 0.2, NULL, 23.9, 4.3, 1.3, 14, 21, 0.24, 149, 0.8, 5, 535, 0.15, 0.8, NULL, NULL, NULL, 0.18, NULL, 0.44, NULL, NULL),
-- TACO 83: colesterol='NA', retinol='NA', riboflavina='Tr'
(83, 'Alho-poró, cru', 91.0, 32, 132, 1.4, 0.1, NULL, 6.9, 2.5, 0.6, 34, 11, 0.10, 36, 0.6, 2, 224, 0.29, 0.2, NULL, 16, 8, 0.06, NULL, 0.08, 0.34, 14.1),
-- TACO 84: colesterol='NA', retinol='NA', piridoxina='Tr'
(84, 'Almeirão, cru', 93.7, 18, 75, 1.8, 0.2, NULL, 3.3, 2.6, 1.0, 19, 21, 0.17, 40, 0.7, 2, 369, 0.10, 0.3, NULL, 566, 283, 0.10, 0.18, NULL, 0.63, 1.7),
-- TACO 85: colesterol='NA', retinol='NA', re='', rae=''
(85, 'Almeirão, refogado', 86.5, 65, 272, 1.7, 4.8, NULL, 5.7, 3.4, 1.2, 63, 17, 0.28, 31, 1.6, 15, 315, 0.06, 0.2, NULL, NULL, NULL, 0.03, 0.06, 0.05, 4.03, 1.5),
-- TACO 86: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr'
(86, 'Batata, baroa, cozida', 79.3, 80, 335, 0.9, 0.2, NULL, 18.9, 1.8, 0.8, 12, 8, 0.22, 29, 0.4, 2, 258, 0.15, 0.4, NULL, NULL, NULL, 0.06, NULL, NULL, 1.98, 17.1),
-- TACO 87: colesterol='NA', sodio='Tr', retinol='NA', riboflavina='Tr', niacina='Tr'
(87, 'Batata, baroa, crua', 73.7, 101, 423, 1.0, 0.2, NULL, 24.0, 2.1, 1.1, 17, 12, 0.07, 45, 0.3, NULL, 505, 0.05, 0.2, NULL, 25, 12, 0.05, NULL, 0.12, NULL, 7.6),
-- TACO 88: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr'
(88, 'Batata, doce, cozida', 80.4, 77, 321, 0.6, 0.1, NULL, 18.4, 2.2, 0.4, 17, 11, 0.14, 15, 0.2, 3, 148, 0.06, 0.1, NULL, NULL, NULL, 0.08, NULL, 0.05, 2.57, 23.8),
-- TACO 89: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(89, 'Batata, doce, crua', 69.5, 118, 495, 1.3, 0.1, NULL, 28.2, 2.6, 0.9, 21, 17, 0.18, 36, 0.4, 9, 340, 0.11, 0.2, NULL, NULL, NULL, 0.06, NULL, 0.10, NULL, 16.5),
-- TACO 90: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', vitamina_c='Tr'
(90, 'Batata, frita, tipo chips, industrializada', 2.7, 543, 2271, 5.6, 36.6, NULL, 51.2, 2.5, 3.9, 12, 24, 0.23, 96, 0.7, 607, 1014, 0.12, 0.6, NULL, NULL, NULL, 0.20, NULL, 0.13, 2.61, NULL),
-- TACO 91: lipidios_g='Tr', colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(91, 'Batata, inglesa, cozida', 86.4, 52, 216, 1.2, NULL, NULL, 11.9, 1.3, 0.5, 4, 5, 0.07, 24, 0.2, 2, 161, 0.06, 0.2, NULL, NULL, NULL, 0.05, NULL, 0.08, NULL, 3.8),
-- TACO 92: lipidios_g='Tr', colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(92, 'Batata, inglesa, crua', 82.9, 64, 269, 1.8, NULL, NULL, 14.7, 1.2, 0.6, 4, 15, 0.10, 39, 0.4, NULL, 302, 0.09, 0.2, NULL, NULL, NULL, 0.10, NULL, 0.15, NULL, 31.1),
-- TACO 93: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr'
(93, 'Batata, inglesa, frita', 44.1, 267, 1118, 5.0, 13.1, NULL, 35.6, 8.1, 2.2, 6, 14, 0.15, 70, 0.4, 2, 489, 0.10, 0.4, NULL, NULL, NULL, 0.17, NULL, 0.10, 2.51, 16.3),
-- TACO 94: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', vitamina_c='Tr'
(94, 'Batata, inglesa, sauté', 83.1, 68, 284, 1.3, 0.9, NULL, 14.1, 1.4, 0.6, 4, 6, 0.08, 32, 0.3, 8, 199, 0.05, 0.2, NULL, NULL, NULL, 0.07, NULL, 0.09, 1.38, NULL),
-- TACO 95: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(95, 'Berinjela, cozida', 94.4, 19, 79, 0.7, 0.1, NULL, 4.5, 2.5, 0.3, 11, 9, 0.11, 15, 0.2, 1, 105, 0.04, 0.1, NULL, NULL, NULL, 0.04, NULL, NULL, NULL, NULL),
-- TACO 96: colesterol='NA', sodio='Tr', retinol='NA', piridoxina='Tr', niacina='Tr'
(96, 'Berinjela, crua', 93.8, 20, 82, 1.2, 0.1, NULL, 4.4, 2.9, 0.4, 9, 13, 0.10, 20, 0.2, NULL, 205, 0.06, 0.1, NULL, 24, 12, 0.04, 0.05, NULL, NULL, 3.0),
-- TACO 97: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(97, 'Beterraba, cozida', 90.6, 32, 135, 1.3, 0.1, NULL, 7.2, 1.9, 0.8, 15, 17, 0.19, 30, 0.2, 23, 245, 0.04, 0.4, NULL, NULL, NULL, 0.09, NULL, NULL, NULL, 1.2),
-- TACO 98: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(98, 'Beterraba, crua', 86.0, 49, 204, 1.9, 0.1, NULL, 11.1, 3.4, 0.9, 18, 24, 1.23, 19, 0.3, 10, 375, 0.08, 0.5, NULL, NULL, NULL, 0.04, NULL, 0.04, NULL, 3.1),
-- TACO 99: retinol='Tr', re='', rae='', tiamina='Tr', niacina='Tr', vitamina_c='Tr'
(99, 'Biscoito, polvilho doce', 5.4, 438, 1831, 1.3, 12.2, 9, 80.5, 1.2, 0.5, 30, 6, 0.08, 23, 1.8, 98, 54, 0.04, 0.1, NULL, NULL, NULL, NULL, 0.03, 0.07, NULL, NULL),
-- TACO 100: colesterol='NA', retinol='NA', re='', rae='', piridoxina='Tr', niacina='Tr'
(100, 'Brócolis, cozido', 92.6, 25, 103, 2.1, 0.5, NULL, 4.4, 3.4, 0.4, 51, 15, 0.12, 33, 0.5, 2, 119, 0.08, 0.2, NULL, NULL, NULL, 0.04, 0.03, NULL, NULL, 42.0);
COMMIT;


-- BLOCO 03: alimentos 101 a 150
BEGIN;
INSERT INTO alimento (id_alimento, descricao, umidade_g, energia_kcal, energia_kj, proteina_g, lipidios_g, colesterol, carboidratos_g, fibra_g, cinzas, calcio, magnesio, manganes, fosforo, ferro, sodio, potassio, cobre, zinco, retinol, re, rae, tiamina, riboflavina, piridoxina, niacina, vitamina_c) VALUES
-- TACO 101: colesterol='NA', retinol='NA'
(101, 'Brócolis, cru', 91.2, 25, 107, 3.6, 0.3, NULL, 4.0, 2.9, 0.8, 86, 30, 0.26, 78, 0.6, 3, 322, 0.06, 0.5, NULL, 279, 140, 0.12, 0.18, 0.08, 1.39, 34.3),
-- TACO 102: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(102, 'Cará, cozido', 78.9, 78, 325, 1.5, 0.1, NULL, 18.9, 2.6, 0.6, 5, 15, 0.02, 28, 0.3, 1, 203, 0.11, 0.2, NULL, NULL, NULL, 0.12, NULL, 0.12, NULL, NULL),
-- TACO 103: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(103, 'Cará, cru', 73.7, 96, 400, 2.3, 0.1, NULL, 23.0, 7.3, 0.9, 4, 11, 0.01, 35, 0.2, NULL, 212, 0.06, 0.2, NULL, NULL, NULL, 0.11, NULL, 0.02, NULL, 8.8),
-- TACO 104: colesterol='NA', retinol='NA', tiamina='Tr', niacina='Tr'
(104, 'Caruru, cru', 87.6, 34, 142, 3.2, 0.6, NULL, 6.0, 4.5, 2.6, 455, 197, 0.89, 77, 4.5, 14, 279, 0.37, 6.0, NULL, 1906, 953, NULL, 0.10, 0.11, NULL, 5.4),
-- TACO 105: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr'
(105, 'Catalonha, crua', 91.8, 24, 100, 1.9, 0.3, NULL, 4.8, 2.0, 1.3, 57, 17, 0.34, 32, 3.1, 9, 412, 0.27, 0.5, NULL, NULL, NULL, NULL, 0.03, 0.36, 1.54, 7.3),
-- TACO 106: colesterol='NA', retinol='NA', riboflavina='Tr', vitamina_c='Tr'
(106, 'Catalonha, refogada', 87.4, 63, 265, 2.0, 4.8, NULL, 4.8, 3.7, 1.0, 63, 16, 0.64, 35, 1.2, 25, 452, 0.18, 0.4, NULL, 850, 425, 0.04, NULL, 0.03, 0.60, NULL),
-- TACO 107: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(107, 'Cebola, crua', 88.9, 39, 165, 1.7, 0.1, NULL, 8.9, 2.2, 0.4, 14, 12, 0.13, 38, 0.2, 1, 176, 0.05, 0.2, NULL, NULL, NULL, 0.04, NULL, 0.14, NULL, 4.7),
-- TACO 108: colesterol='NA', retinol='NA', niacina='Tr'
(108, 'Cebolinha, crua', 93.9, 20, 82, 1.9, 0.4, NULL, 3.4, 3.6, 0.5, 80, 25, 0.13, 27, 0.6, 2, 206, 0.04, 0.3, NULL, 134, 67, 0.03, 0.04, 0.08, NULL, 31.8),
-- TACO 109: colesterol='NA', retinol='NA', riboflavina='Tr', vitamina_c='Tr'
(109, 'Cenoura, cozida', 91.7, 30, 125, 0.8, 0.2, NULL, 6.7, 2.6, 0.6, 26, 14, 0.05, 27, 0.1, 8, 176, 0.02, 0.2, NULL, 612, 306, 0.07, NULL, 0.06, 2.68, NULL),
-- TACO 110: colesterol='NA', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(110, 'Cenoura, crua', 90.1, 34, 143, 1.3, 0.2, NULL, 7.7, 3.2, 0.9, 23, 11, 0.05, 28, 0.2, 3, 315, 0.05, 0.2, NULL, 1326, 663, NULL, NULL, 0.05, NULL, 5.1),
-- TACO 111: colesterol='NA', retinol='NA', re='', rae='', piridoxina='Tr'
(111, 'Chicória, crua', 95.1, 14, 58, 1.1, 0.1, NULL, 2.9, 2.2, 0.8, 45, 14, 0.13, 13, 0.5, 14, 425, 0.04, 0.1, NULL, NULL, NULL, 0.03, 0.10, NULL, 0.68, 6.5),
-- TACO 112: lipidios_g='Tr', colesterol='NA', cobre='Tr', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(112, 'Chuchu, cozido', 94.6, 19, 78, 0.4, NULL, NULL, 4.8, 1.0, 0.2, 8, 7, 0.07, 13, 0.1, 2, 54, NULL, 0.1, NULL, NULL, NULL, 0.03, NULL, NULL, NULL, 5.6),
-- TACO 113: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(113, 'Chuchu, cru', 94.8, 17, 71, 0.7, 0.1, NULL, 4.1, 1.3, 0.3, 12, 7, 0.08, 18, 0.2, NULL, 126, 0.03, 0.1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 10.6),
-- TACO 114: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(114, 'Coentro, folhas desidratadas', 10.6, 309, 1293, 20.9, 10.4, NULL, 48.0, 37.3, 10.2, 784, 393, 10.48, 388, 81.4, 18, 3223, 4.09, 4.7, NULL, NULL, NULL, 0.10, 0.11, 0.09, NULL, 40.8),
-- TACO 115: colesterol='NA', retinol='NA'
(115, 'Couve, manteiga, crua', 90.9, 27, 113, 2.9, 0.5, NULL, 4.3, 3.1, 1.3, 131, 35, 1.02, 49, 0.5, 6, 403, 0.06, 0.4, NULL, 496, 248, 0.20, 0.31, 0.06, 2.29, 96.7),
-- TACO 116: colesterol='NA', retinol='NA', tiamina='Tr', niacina='Tr'
(116, 'Couve, manteiga, refogada', 81.5, 90, 378, 1.7, 6.6, NULL, 8.7, 5.7, 1.5, 177, 26, 0.12, 33, 0.5, 11, 315, 0.02, 0.2, NULL, 384, 192, NULL, 0.05, 0.07, NULL, 76.9),
-- TACO 117: colesterol='NA', retinol='NA', niacina='Tr'
(117, 'Couve-flor, crua', 92.8, 23, 94, 1.9, 0.2, NULL, 4.5, 2.4, 0.6, 18, 12, 0.16, 57, 0.5, 3, 256, 0.03, 0.3, NULL, 2, 1, 0.03, 0.09, 0.10, NULL, 36.1),
-- TACO 118: colesterol='NA', cobre='Tr', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(118, 'Couve-flor, cozida', 94.3, 19, 80, 1.2, 0.3, NULL, 3.9, 2.1, 0.3, 16, 5, 0.10, 25, 0.1, 2, 80, NULL, 0.3, NULL, NULL, NULL, 0.04, NULL, NULL, NULL, 23.7),
-- TACO 119: colesterol='NA', retinol='NA', niacina='Tr'
(119, 'Espinafre, Nova Zelândia, cru', 94.0, 16, 67, 2.0, 0.2, NULL, 2.6, 2.1, 1.2, 98, 82, 0.71, 25, 0.4, 17, 336, 0.06, 0.3, NULL, 484, 242, 0.10, 0.21, 0.06, NULL, 2.4),
-- TACO 120: colesterol='NA', retinol='NA', niacina='Tr'
(120, 'Espinafre, Nova Zelândia, refogado', 86.6, 67, 281, 2.7, 5.4, NULL, 4.2, 2.5, 1.0, 112, 123, 0.61, 34, 0.6, 47, 149, 0.04, 0.6, NULL, 624, 312, 0.08, 0.13, 0.13, NULL, 5.3),
-- TACO 121: colesterol='NA', manganes='Tr', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(121, 'Farinha, de mandioca, crua', 9.4, 361, 1510, 1.6, 0.3, NULL, 87.9, 6.4, 0.9, 65, 37, NULL, 42, 1.1, 1, 340, 0.08, 0.4, NULL, NULL, NULL, 0.14, NULL, 0.04, NULL, NULL),
-- TACO 122: colesterol='NA', cobre='Tr', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(122, 'Farinha, de mandioca, torrada', 8.3, 365, 1528, 1.2, 0.3, NULL, 89.2, 6.5, 1.0, 76, 40, 0.37, 39, 1.2, 10, 328, NULL, 0.4, NULL, NULL, NULL, NULL, NULL, 0.81, NULL, NULL),
-- TACO 123: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(123, 'Farinha, de puba', 9.8, 360, 1507, 1.6, 0.5, NULL, 87.3, 4.2, 0.8, 41, 27, 0.16, 33, 1.4, 4, 338, 0.07, 0.3, NULL, NULL, NULL, 0.09, NULL, NULL, NULL, NULL),
-- TACO 124: colesterol='NA', manganes='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(124, 'Fécula, de mandioca', 17.8, 331, 1384, 0.5, 0.3, NULL, 81.1, 0.6, 0.3, 12, 3, NULL, 60, 0.1, 2, 48, NULL, NULL, NULL, NULL, NULL, 0.03, NULL, NULL, NULL, NULL),
-- TACO 125: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', niacina='Tr'
(125, 'Feijão, broto, cru', 87.5, 39, 162, 4.2, 0.1, NULL, 7.8, 2.0, 0.5, 14, 25, 0.19, 75, 0.8, 2, 189, 0.17, 0.6, NULL, NULL, NULL, NULL, 0.04, 0.15, NULL, 12.0),
-- TACO 126: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(126, 'Inhame, cru', 73.3, 97, 405, 2.1, 0.2, NULL, 23.2, 1.7, 1.2, 12, 29, 0.15, 65, 0.4, NULL, 568, 0.17, 0.3, NULL, NULL, NULL, 0.08, NULL, 0.11, NULL, 5.6),
-- TACO 127: colesterol='NA', sodio='Tr', retinol='NA', piridoxina='Tr', niacina='Tr'
(127, 'Jiló, cru', 91.6, 27, 114, 1.4, 0.2, NULL, 6.2, 4.8, 0.6, 20, 21, 0.14, 29, 0.3, NULL, 213, 0.07, 0.1, NULL, 13, 6, 0.07, 0.04, NULL, NULL, 6.8),
-- TACO 128: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(128, 'Jurubeba, crua', 66.6, 126, 526, 4.4, 3.9, NULL, 23.1, 23.9, 2.0, 151, 65, 0.52, 155, 0.9, 1, 619, 1.16, 0.6, NULL, NULL, NULL, 0.13, 0.02, 0.20, NULL, 13.8),
-- TACO 129: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(129, 'Mandioca, cozida', 68.7, 125, 524, 0.6, 0.3, NULL, 30.1, 1.6, 0.4, 19, 27, 0.06, 22, 0.1, 1, 100, 0.01, 0.2, NULL, NULL, NULL, 0.06, NULL, 0.03, NULL, 11.1),
-- TACO 130: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(130, 'Mandioca, crua', 61.8, 151, 634, 1.1, 0.3, NULL, 36.2, 1.9, 0.6, 15, 44, 0.05, 29, 0.3, 2, 208, 0.07, 0.2, NULL, NULL, NULL, NULL, NULL, 0.04, NULL, 16.5),
-- TACO 131: colesterol='NA', cobre='Tr', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(131, 'Mandioca, farofa, temperada', 6.4, 406, 1697, 2.1, 9.1, NULL, 80.3, 7.8, 2.1, 66, 34, 0.29, 45, 1.4, 575, 201, NULL, 0.2, NULL, NULL, NULL, 0.10, NULL, 0.15, NULL, NULL),
-- TACO 132: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(132, 'Mandioca, frita', 36.6, 300, 1255, 1.4, 11.2, NULL, 50.3, 1.9, 0.6, 23, 95, 0.18, 57, 0.3, 9, 176, 0.12, 0.4, NULL, NULL, NULL, 0.05, NULL, 0.04, NULL, NULL),
-- TACO 133: colesterol='NA', retinol='NA'
(133, 'Manjericão, cru', 93.0, 21, 88, 2.0, 0.4, NULL, 3.6, 3.3, 1.0, 211, 58, 0.17, 40, 1.0, 4, 252, 0.16, 0.5, NULL, 1035, 517, 0.06, 0.21, 0.06, 0.90, 2.3),
-- TACO 134: colesterol='NA', retinol='NA', niacina='Tr'
(134, 'Maxixe, cru', 95.1, 14, 58, 1.4, 0.1, NULL, 2.7, 2.2, 0.7, 21, 10, 0.07, 25, 0.4, 11, 328, 0.02, 0.2, NULL, 6, 3, 0.06, 0.02, 0.04, NULL, 9.6),
-- TACO 135: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(135, 'Mostarda, folha, crua', 93.4, 18, 76, 2.1, 0.2, NULL, 3.2, 1.9, 1.1, 68, 16, 0.14, 58, 1.1, 3, 364, 0.05, 0.3, NULL, NULL, NULL, 0.05, 0.04, 0.05, NULL, 38.6),
-- TACO 136: re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(136, 'Nhoque, batata, cozido', 55.0, 181, 756, 5.9, 1.9, 15, 36.8, 1.8, 0.5, 11, 18, 0.30, 68, 1.6, 7, 164, 0.10, 0.5, 15, NULL, NULL, 0.08, NULL, 0.04, NULL, NULL),
-- TACO 137: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(137, 'Nabo, cru', 93.8, 18, 76, 1.2, 0.1, NULL, 4.1, 2.6, 0.8, 42, 15, 4.42, 17, 0.2, 2, 280, 0.02, 0.2, NULL, NULL, NULL, 0.07, NULL, 0.03, NULL, 9.6),
-- TACO 138: colesterol='NA', retinol='NA', re='', rae='', piridoxina='Tr', niacina='Tr'
(138, 'Palmito, juçara, em conserva', 91.4, 23, 97, 1.8, 0.4, NULL, 4.3, 3.2, 2.1, 58, 34, 10.82, 40, 0.3, 514, 244, 0.23, 0.7, NULL, NULL, NULL, 0.06, 0.04, NULL, NULL, 2.0),
-- TACO 139: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(139, 'Palmito, pupunha, em conserva', 89.4, 29, 123, 2.5, 0.5, NULL, 5.5, 2.6, 2.1, 32, 25, 0.14, 55, 0.2, 563, 206, 0.08, 0.4, NULL, NULL, NULL, 0.03, NULL, NULL, NULL, 8.7),
-- TACO 140: re='', rae='', niacina='Tr', vitamina_c=''
(140, 'Pão, de queijo, assado', 33.7, 363, 1519, 5.1, 24.6, 68, 34.2, 0.6, 2.3, 102, 8, 0.03, 94, 0.3, 773, 93, 0.01, 0.6, 61, NULL, NULL, 0.04, 0.10, 0.04, NULL, NULL),
-- TACO 141: manganes='Tr', cobre='Tr', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(141, 'Pão, de queijo, cru', 41.8, 295, 1232, 3.6, 14.0, 63, 38.5, 1.0, 2.0, 88, 7, NULL, 79, 0.3, 405, 58, NULL, 0.4, 48, NULL, NULL, NULL, 0.08, NULL, NULL, NULL),
-- TACO 142: lipidios_g='Tr', colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', piridoxina='Tr', niacina='Tr'
(142, 'Pepino, cru', 96.8, 10, 40, 0.9, NULL, NULL, 2.0, 1.1, 0.3, 10, 9, 0.08, 12, 0.1, NULL, 154, 0.04, 0.1, NULL, 4, 2, NULL, 0.03, NULL, NULL, 5.0),
-- TACO 143: colesterol='NA', sodio='Tr', retinol='NA', niacina='Tr'
(143, 'Pimentão, amarelo, cru', 91.9, 28, 117, 1.2, 0.4, NULL, 6.0, 1.9, 0.5, 10, 11, 0.08, 22, 0.4, NULL, 221, 0.04, 0.2, NULL, 40, 20, 0.04, 0.03, 0.06, NULL, 201.4),
-- TACO 144: colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(144, 'Pimentão, verde, cru', 93.5, 21, 89, 1.1, 0.2, NULL, 4.9, 2.6, 0.4, 9, 8, 0.14, 17, 0.4, NULL, 174, 0.07, 0.1, NULL, 46, 23, NULL, NULL, NULL, NULL, 100.2),
-- TACO 145: colesterol='NA', sodio='Tr', retinol='NA', niacina='Tr'
(145, 'Pimentão, vermelho, cru', 92.9, 23, 97, 1.0, 0.1, NULL, 5.5, 1.6, 0.4, 6, 11, 0.06, 20, 0.3, NULL, 211, 0.04, 0.2, NULL, 96, 48, 0.05, 0.06, 0.02, NULL, 158.2),
-- TACO 146: lipidios_g='Tr', colesterol='NA', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(146, 'Polvilho, doce', 12.6, 351, 1470, 0.4, NULL, NULL, 86.8, 0.2, 0.2, 27, 4, 0.09, 8, 0.5, 2, 38, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 147: colesterol='NA', retinol='NA', riboflavina='Tr', niacina='Tr'
(147, 'Quiabo, cru', 90.6, 30, 125, 1.9, 0.3, NULL, 6.4, 4.6, 0.8, 112, 50, 0.46, 56, 0.4, 1, 249, 0.17, 0.6, NULL, 49, 25, 0.10, NULL, 0.03, NULL, 5.6),
-- TACO 148: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(148, 'Rabanete, cru', 95.1, 14, 57, 1.4, 0.1, NULL, 2.7, 2.2, 0.7, 21, 10, 0.07, 25, 0.4, 11, 328, 0.02, 0.2, NULL, NULL, NULL, 0.06, 0.02, 0.04, NULL, 9.6),
-- TACO 149: colesterol='NA', retinol='NA', tiamina='Tr', niacina='Tr'
(149, 'Repolho, branco, cru', 94.7, 17, 72, 0.9, 0.1, NULL, 3.9, 1.9, 0.4, 35, 9, 0.13, 14, 0.2, 4, 150, 0.02, 0.2, NULL, 6, 3, NULL, 0.03, 0.06, NULL, 18.7),
-- TACO 150: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(150, 'Repolho, roxo, cru', 90.1, 31, 129, 1.9, 0.1, NULL, 7.2, 2.0, 0.7, 44, 18, 0.25, 58, 0.5, 2, 328, 0.90, 0.3, NULL, NULL, NULL, 0.07, NULL, 0.09, NULL, 43.2);
COMMIT;


-- BLOCO 04: alimentos 151 a 200
BEGIN;
INSERT INTO alimento (id_alimento, descricao, umidade_g, energia_kcal, energia_kj, proteina_g, lipidios_g, colesterol, carboidratos_g, fibra_g, cinzas, calcio, magnesio, manganes, fosforo, ferro, sodio, potassio, cobre, zinco, retinol, re, rae, tiamina, riboflavina, piridoxina, niacina, vitamina_c) VALUES
-- TACO 151: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr'
(151, 'Repolho, roxo, refogado', 88.7, 42, 175, 1.8, 1.2, NULL, 7.6, 1.8, 0.7, 43, 17, 0.26, 59, 0.5, 3, 321, 0.02, 0.3, NULL, NULL, NULL, 0.07, NULL, 0.07, 0.63, 40.5),
-- TACO 152: colesterol='NA', retinol='NA', riboflavina='Tr', piridoxina='Tr'
(152, 'Rúcula, crua', 94.8, 13, 55, 1.8, 0.1, NULL, 2.2, 1.7, 1.1, 117, 18, 0.24, 25, 0.9, 9, 233, 0.04, 0.2, NULL, 533, 266, 0.04, NULL, NULL, 0.35, 46.3),
-- TACO 153: colesterol='NA', retinol='NA'
(153, 'Salsa, crua', 88.7, 33, 140, 3.3, 0.6, NULL, 5.7, 1.9, 1.8, 179, 21, 1.88, 49, 3.2, 2, 711, 0.20, 1.3, NULL, 1743, 872, 0.12, 0.15, 0.47, 0.72, 51.7),
-- TACO 154: colesterol='NA', retinol='NA', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(154, 'Seleta de legumes, enlatada', 82.1, 57, 237, 3.4, 0.4, NULL, 12.7, 3.1, 1.4, 16, 16, 0.13, 49, 1.1, 398, 122, 0.08, 0.5, NULL, 244, 122, 0.03, NULL, NULL, 3.72, NULL),
-- TACO 155: colesterol='NA', retinol='NA', tiamina='Tr', niacina='Tr'
(155, 'Serralha, crua', 90.2, 30, 127, 2.7, 0.7, NULL, 4.9, 3.5, 1.4, 126, 30, 0.23, 48, 1.3, 19, 265, 0.20, 1.3, NULL, 1134, 567, NULL, 0.11, 0.08, NULL, 1.5),
-- TACO 156: colesterol='NA', retinol='NA', tiamina='Tr', niacina='Tr'
(156, 'Taioba, crua', 89.2, 34, 143, 2.9, 0.9, NULL, 5.4, 4.5, 1.5, 141, 38, 0.66, 53, 1.9, 1, 290, 0.16, 0.6, NULL, 1160, 580, NULL, 0.10, 0.10, NULL, 17.9),
-- TACO 157: colesterol='NA', retinol='NA', riboflavina='Tr', niacina='Tr'
(157, 'Tomate, com semente, cru', 95.1, 15, 64, 1.1, 0.2, NULL, 3.1, 1.2, 0.5, 7, 11, 0.07, 20, 0.2, 1, 222, 0.04, 0.1, NULL, 54, 27, 0.12, NULL, 0.02, NULL, 21.2),
-- TACO 158: colesterol='NA', retinol='NA', tiamina='Tr', riboflavina='Tr'
(158, 'Tomate, extrato', 79.7, 61, 255, 2.4, 0.2, NULL, 15.0, 2.8, 2.8, 29, 29, 0.18, 47, 2.1, 498, 680, 0.20, 0.4, NULL, 166, 83, NULL, NULL, 0.11, 2.42, 18.0),
-- TACO 159: colesterol='NA', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(159, 'Tomate, molho industrializado', 88.1, 38, 161, 1.4, 0.9, NULL, 7.7, 3.1, 1.9, 12, 17, 0.08, 27, 1.6, 418, 388, 0.08, 0.1, NULL, 76, 38, NULL, NULL, 0.06, NULL, 2.7),
-- TACO 160: lipidios_g='Tr', colesterol='NA', manganes='', retinol='NA', tiamina='Tr', riboflavina='Tr'
(160, 'Tomate, purê', 90.8, 28, 117, 1.4, NULL, NULL, 6.9, 1.0, 1.0, 13, 15, NULL, 30, 1.3, 104, 308, 0.09, 0.3, NULL, 90, 45, NULL, NULL, 0.07, 1.18, 5.4),
-- TACO 161: lipidios_g='Tr', colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(161, 'Tomate, salada', 93.6, 21, 86, 0.8, NULL, NULL, 5.1, 2.3, 0.4, 7, 10, 0.04, 23, 0.3, 5, 161, 0.07, 0.2, NULL, NULL, NULL, 0.06, 0.04, 0.05, NULL, 12.8),
-- TACO 162: colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', piridoxina='Tr', niacina='Tr'
(162, 'Vagem, crua', 92.2, 25, 104, 1.8, 0.2, NULL, 5.3, 2.4, 0.5, 41, 18, 0.50, 28, 0.4, NULL, 208, 0.06, 0.3, NULL, 32, 16, NULL, 0.08, NULL, NULL, 1.2),
-- TACO 163: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr'
(163, 'Abacate, cru', 83.8, 96, 402, 1.2, 8.4, NULL, 6.0, 6.3, 0.5, 8, 15, 0.17, 22, 0.2, NULL, 206, 0.15, 0.2, NULL, NULL, NULL, NULL, 0.04, NULL, NULL, 8.7),
-- TACO 164: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', piridoxina='Tr', niacina='Tr'
(164, 'Abacaxi, cru', 86.3, 48, 202, 0.9, 0.1, NULL, 12.3, 1.0, 0.4, 22, 18, 1.62, 13, 0.3, NULL, 131, 0.11, 0.1, NULL, NULL, NULL, 0.17, 0.02, NULL, NULL, 34.6),
-- TACO 165: colesterol='NA', retinol='NA', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(165, 'Abacaxi, polpa, congelada', 91.3, 31, 128, 0.5, 0.1, NULL, 7.8, 0.3, 0.3, 14, 10, 1.02, 8, 0.4, 1, 107, 0.04, 0.1, NULL, 2, 1, 0.05, NULL, NULL, NULL, 1.2),
-- TACO 166: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', tiamina='Tr', niacina='Tr'
(166, 'Abiu, cru', 83.1, 62, 261, 0.8, 0.7, NULL, 14.9, 1.7, 0.4, 6, 9, 0.08, 20, 0.2, NULL, 128, 0.09, 0.1, NULL, NULL, NULL, NULL, 0.04, 0.05, NULL, 10.3),
-- TACO 167: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(167, 'Açaí, polpa, com xarope de guaraná e glucose', 73.9, 110, 461, 0.7, 3.7, NULL, 21.5, 1.7, 0.3, 22, 13, 3.29, 11, 0.3, 15, 75, 0.14, 0.2, NULL, NULL, NULL, NULL, NULL, 0.07, NULL, 10.3),
-- TACO 168: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', niacina='Tr', vitamina_c='Tr'
(168, 'Açaí, polpa, congelada', 88.7, 58, 243, 0.8, 3.9, NULL, 6.2, 2.6, 0.3, 35, 17, 6.16, 16, 0.4, 5, 124, 0.18, 0.3, NULL, NULL, NULL, NULL, 0.04, 0.07, NULL, NULL),
-- TACO 169: colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', piridoxina='Tr'
(169, 'Acerola, crua', 90.5, 33, 140, 0.9, 0.2, NULL, 8.0, 1.5, 0.4, 13, 13, 0.07, 9, 0.2, NULL, 165, 0.07, 0.1, NULL, 247, 124, NULL, 0.04, NULL, 1.38, 941.4),
-- TACO 170: lipidios_g='Tr', colesterol='NA', retinol='NA', tiamina='Tr', piridoxina='Tr', niacina='Tr'
(170, 'Acerola, polpa, congelada', 93.6, 22, 92, 0.6, NULL, NULL, 5.5, 0.7, 0.3, 8, 9, 0.03, 13, 0.2, 1, 112, 0.04, 0.1, NULL, 192, 96, NULL, 0.10, NULL, NULL, 623.2),
-- TACO 171: lipidios_g='Tr', colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', niacina='Tr'
(171, 'Ameixa, calda, enlatada', 52.2, 183, 765, 0.4, NULL, NULL, 46.9, 0.5, 0.5, 13, 10, 0.10, 21, 2.2, 3, 221, 0.03, 0.1, NULL, NULL, NULL, NULL, 0.23, 0.37, NULL, 4.3),
-- TACO 172: lipidios_g='Tr', colesterol='NA', sodio='Tr', retinol='NA', riboflavina='Tr', niacina='Tr'
(172, 'Ameixa, crua', 84.8, 53, 220, 0.8, NULL, NULL, 13.9, 2.4, 0.6, 6, 5, 0.03, 14, 0.1, NULL, 134, 0.06, 0.1, NULL, 27, 14, 0.07, NULL, 0.03, NULL, 7.6),
-- TACO 173: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', niacina='Tr'
(173, 'Ameixa, em calda, enlatada, drenada', 50.3, 177, 742, 1.0, 0.3, NULL, 47.7, 4.5, 0.7, 39, 14, 0.20, 26, 2.7, 3, 263, 0.16, 0.2, NULL, NULL, NULL, NULL, 0.22, 0.08, NULL, 5.2),
-- TACO 174: colesterol='NA', retinol='NA', re='', rae=''
(174, 'Atemóia, crua', 72.7, 97, 406, 1.0, 0.3, NULL, 25.3, 2.1, 0.7, 23, 25, 0.16, 23, 0.2, 1, 300, 0.17, 0.2, NULL, NULL, NULL, 0.09, 0.07, 0.07, 1.58, 10.1),
-- TACO 175: colesterol='NA', sodio='Tr', retinol='NA', niacina='Tr'
(175, 'Banana, da terra, crua', 63.9, 128, 536, 1.4, 0.2, NULL, 33.7, 1.5, 0.8, 4, 24, 0.16, 26, 0.3, NULL, 328, 0.05, 0.2, NULL, 239, 119, 0.03, 0.02, 0.14, NULL, 15.7),
-- TACO 176: colesterol='NA', retinol='NA', riboflavina='Tr', vitamina_c='Tr'
(176, 'Banana, doce em barra', 21.1, 280, 1172, 2.2, 0.1, NULL, 75.7, 3.8, 1.0, 12, 49, 0.84, 37, 0.6, 10, 518, 0.16, 0.3, NULL, 27, 14, 0.03, NULL, 0.06, 1.41, NULL),
-- TACO 177: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(177, 'Banana, figo, crua', 70.1, 105, 440, 1.1, 0.1, NULL, 27.8, 2.8, 0.8, 6, 30, 0.21, 16, 0.2, NULL, 387, 0.06, 0.1, NULL, NULL, NULL, 0.09, NULL, 0.03, NULL, 17.5),
-- TACO 178: colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(178, 'Banana, maçã, crua', 75.2, 87, 363, 1.8, 0.1, NULL, 22.3, 2.6, 0.6, 3, 24, 0.60, 29, 0.2, NULL, 264, 0.11, 0.1, NULL, 6, 3, NULL, NULL, 0.14, NULL, 10.5),
-- TACO 179: colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', niacina='Tr'
(179, 'Banana, nanica, crua', 73.8, 92, 383, 1.4, 0.1, NULL, 23.8, 1.9, 0.8, 3, 28, 0.14, 27, 0.3, NULL, 376, 0.10, 0.2, NULL, 14, 7, NULL, 0.02, 0.14, NULL, 5.9),
-- TACO 180: colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(180, 'Banana, ouro, crua', 68.2, 112, 470, 1.5, 0.2, NULL, 29.3, 2.0, 0.8, 3, 28, 0.09, 22, 0.3, NULL, 355, 0.08, 0.3, NULL, 50, 25, NULL, NULL, 0.14, NULL, 7.6),
-- TACO 181: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr', vitamina_c='Tr'
(181, 'Banana, pacova, crua', 77.7, 78, 326, 1.2, 0.1, NULL, 20.3, 2.0, 0.7, 5, 30, 0.41, 20, 0.4, 1, 267, 0.06, 0.1, NULL, NULL, NULL, 0.05, 0.03, 0.17, NULL, NULL),
-- TACO 182: colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', niacina='Tr'
(182, 'Banana, prata, crua', 71.9, 98, 411, 1.3, 0.1, NULL, 26.0, 2.0, 0.8, 8, 26, 0.42, 22, 0.4, NULL, 358, 0.05, 0.1, NULL, 32, 16, NULL, 0.02, 0.10, NULL, 21.6),
-- TACO 183: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(183, 'Cacau, cru', 79.2, 74, 311, 1.0, 0.1, NULL, 19.4, 2.2, 0.3, 12, 25, 0.04, 9, 0.3, 1, 72, 0.15, 0.6, NULL, NULL, NULL, 0.25, NULL, 0.04, NULL, 13.6),
-- TACO 184: lipidios_g='Tr', colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(184, 'Cajá-Manga, cru', 86.9, 46, 191, 1.3, NULL, NULL, 11.4, 2.6, 0.4, 13, 11, 0.05, 24, 0.2, 1, 119, 0.02, 0.2, NULL, NULL, NULL, 0.11, NULL, 0.05, NULL, 26.7),
-- TACO 185: colesterol='NA', retinol='NA', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(185, 'Cajá, polpa, congelada', 92.4, 26, 110, 0.6, 0.2, NULL, 6.4, 1.4, 0.4, 9, 7, 0.07, 26, 0.3, 7, 148, 0.10, 0.1, NULL, 106, 53, 0.04, NULL, NULL, NULL, NULL),
-- TACO 186: colesterol='NA', retinol='NA', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(186, 'Caju, cru', 88.1, 43, 180, 1.0, 0.3, NULL, 10.3, 1.7, 0.3, 1, 10, 0.12, 16, 0.2, 3, 124, 0.07, 0.1, NULL, 15, 7, NULL, NULL, NULL, NULL, 219.3),
-- TACO 187: colesterol='NA', retinol='NA', tiamina='Tr', piridoxina='Tr'
(187, 'Caju, polpa, congelada', 89.8, 37, 153, 0.5, 0.2, NULL, 9.4, 0.8, 0.2, 1, 7, 0.05, 10, 0.1, 4, 88, 0.07, 0.1, NULL, 22, 11, NULL, 0.02, NULL, 2.25, 119.7),
-- TACO 188: colesterol='NA', retinol='NA', tiamina='Tr', piridoxina='Tr', niacina='Tr'
(188, 'Caju, suco concentrado, envasado', 88.4, 45, 189, 0.4, 0.2, NULL, 10.7, 0.6, 0.3, 1, 8, 0.06, 11, 0.1, 45, 107, 0.04, 0.1, NULL, 10, 5, NULL, 0.03, NULL, NULL, 138.7),
-- TACO 189: colesterol='NA', cobre='Tr', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(189, 'Caqui, chocolate, cru', 79.7, 71, 299, 0.4, 0.1, NULL, 19.3, 6.5, 0.5, 18, 9, 0.39, 18, 0.1, 2, 164, NULL, 0.2, NULL, NULL, NULL, NULL, NULL, 0.03, NULL, 29.6),
-- TACO 190: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(190, 'Carambola, crua', 87.1, 46, 191, 0.9, 0.2, NULL, 11.5, 2.0, 0.4, 5, 7, 0.13, 11, 0.2, 4, 133, 0.08, 0.2, NULL, NULL, NULL, 0.12, NULL, NULL, NULL, 60.9),
-- TACO 191: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(191, 'Ciriguela, crua', 78.7, 76, 316, 1.4, 0.4, NULL, 18.9, 3.9, 0.7, 27, 18, 0.06, 49, 0.4, 2, 248, 0.12, 0.5, NULL, NULL, NULL, 0.14, NULL, NULL, NULL, 27.0),
-- TACO 192: colesterol='NA', retinol='NA', re='', rae=''
(192, 'Cupuaçu, cru', 86.2, 49, 207, 1.2, 1.0, NULL, 10.4, 3.1, 1.2, 13, 18, 0.07, 21, 0.5, 3, 331, 0.07, 0.3, NULL, NULL, NULL, 0.37, 0.04, 0.07, 4.34, 24.5),
-- TACO 193: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(193, 'Cupuaçu, polpa, congelada', 86.6, 49, 204, 0.8, 0.6, NULL, 11.4, 1.6, 0.6, 5, 14, 0.17, 14, 0.3, 1, 291, 0.14, 0.2, NULL, NULL, NULL, 0.07, 0.07, 0.05, NULL, 10.5),
-- TACO 194: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(194, 'Figo, cru', 88.2, 41, 173, 1.0, 0.2, NULL, 10.2, 1.8, 0.4, 27, 11, 0.06, 15, 0.2, NULL, 174, 0.13, 0.1, NULL, NULL, NULL, 0.05, NULL, NULL, NULL, 0.8),
-- TACO 195: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(195, 'Figo, enlatado, em calda', 48.8, 184, 771, 0.6, 0.2, NULL, 50.3, 2.0, 0.2, 33, 7, 0.16, 6, 0.5, 7, 39, 0.25, 0.1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 5.2),
-- TACO 196: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(196, 'Fruta-pão, crua', 80.9, 67, 281, 1.1, 0.2, NULL, 17.2, 5.5, 0.7, 34, 24, 0.04, 27, 0.2, 1, 188, 0.07, 0.1, NULL, NULL, NULL, 0.03, NULL, NULL, NULL, 9.9),
-- TACO 197: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(197, 'Goiaba, branca, com casca, crua', 85.7, 52, 216, 0.9, 0.5, NULL, 12.4, 6.3, 0.5, 5, 7, 0.07, 16, 0.2, NULL, 220, 0.04, 0.2, NULL, NULL, NULL, NULL, NULL, 0.03, NULL, 99.2),
-- TACO 198: colesterol='NA', retinol='NA', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(198, 'Goiaba, doce em pasta', 24.8, 269, 1125, 0.6, 0.0, NULL, 74.1, 3.7, 0.5, 10, 6, 0.11, 54, 0.4, 4, 165, 0.06, 0.1, NULL, 136, 68, 0.07, NULL, NULL, NULL, 23.1),
-- TACO 199: colesterol='NA', retinol='NA', tiamina='Tr', riboflavina='Tr', piridoxina='Tr'
(199, 'Goiaba, doce, cascão', 20.3, 286, 1195, 0.4, 0.1, NULL, 78.7, 4.4, 0.5, 15, 10, 0.16, 28, 0.4, 11, 251, 0.08, 0.1, NULL, 50, 25, NULL, NULL, NULL, 1.41, 34.3),
-- TACO 200: colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(200, 'Goiaba, vermelha, com casca, crua', 85.0, 54, 227, 1.1, 0.4, NULL, 13.0, 6.2, 0.5, 4, 7, 0.09, 15, 0.2, NULL, 198, 0.04, 0.1, NULL, 38, 19, NULL, NULL, 0.03, NULL, 80.6);
COMMIT;


-- BLOCO 05: alimentos 201 a 250
BEGIN;
INSERT INTO alimento (id_alimento, descricao, umidade_g, energia_kcal, energia_kj, proteina_g, lipidios_g, colesterol, carboidratos_g, fibra_g, cinzas, calcio, magnesio, manganes, fosforo, ferro, sodio, potassio, cobre, zinco, retinol, re, rae, tiamina, riboflavina, piridoxina, niacina, vitamina_c) VALUES
-- TACO 201: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(201, 'Graviola, crua', 82.2, 62, 258, 0.8, 0.2, NULL, 15.8, 1.9, 1.0, 40, 23, 0.08, 19, 0.2, 4, 250, 0.04, 0.1, NULL, NULL, NULL, 0.17, 0.12, 0.03, NULL, 19.1),
-- TACO 202: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr'
(202, 'Graviola, polpa, congelada', 89.2, 38, 160, 0.6, 0.1, NULL, 9.8, 1.2, 0.4, 6, 10, 0.06, 17, 0.1, 3, 170, 0.06, 0.1, NULL, NULL, NULL, NULL, 0.09, NULL, NULL, 10.5),
-- TACO 203: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(203, 'Jabuticaba, crua', 83.6, 58, 243, 0.6, 0.1, NULL, 15.3, 2.3, 0.4, 8, 18, 0.30, 15, 0.1, NULL, 130, 0.07, 0.3, NULL, NULL, NULL, 0.06, NULL, NULL, NULL, 16.2),
-- TACO 204: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(204, 'Jaca, crua', 75.1, 88, 368, 1.4, 0.3, NULL, 22.5, 2.4, 0.8, 11, 40, 0.48, 14, 0.4, 2, 234, 0.09, 0.2, NULL, NULL, NULL, 0.10, 0.04, 0.05, NULL, 14.8),
-- TACO 205: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr'
(205, 'Jambo, cru', 92.1, 27, 113, 0.9, 0.1, NULL, 6.5, 5.1, 0.5, 14, 14, 0.05, 18, 0.1, 22, 135, 0.02, 0.1, NULL, NULL, NULL, 0.08, NULL, NULL, 1.18, 3.8),
-- TACO 206: colesterol='NA', manganes='Tr', retinol='NA', riboflavina='Tr', niacina='Tr'
(206, 'Jamelão, cru', 87.7, 41, 172, 0.5, 0.1, NULL, 10.6, 1.8, 1.0, 3, 2, NULL, 4, 0.0, 1, 394, 0.03, 0.0, NULL, 8, 4, 0.17, NULL, 0.12, NULL, 27.1),
-- TACO 207: colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(207, 'Kiwi, cru', 85.9, 51, 214, 1.3, 0.6, NULL, 11.5, 2.7, 0.7, 24, 11, 0.05, 33, 0.3, NULL, 269, 0.15, 0.1, NULL, 5, 3, NULL, NULL, 0.06, NULL, 70.8),
-- TACO 208: colesterol='NA', sodio='Tr', retinol='NA', piridoxina='Tr', niacina='Tr'
(208, 'Laranja, baía, crua', 87.1, 45, 190, 1.0, 0.1, NULL, 11.5, 1.1, 0.4, 35, 9, 0.04, 24, 0.1, NULL, 174, 0.04, 0.1, NULL, 4, 2, 0.06, 0.02, NULL, NULL, 56.9),
-- TACO 209: lipidios_g='Tr', colesterol='NA', fibra_g='Tr', sodio='Tr', zinco='Tr', retinol='NA', riboflavina='Tr', niacina='Tr'
(209, 'Laranja, baía, suco', 90.2, 37, 153, 0.7, NULL, NULL, 8.7, NULL, 0.4, 6, 8, 0.02, 22, 0.1, NULL, 173, 0.02, NULL, NULL, 4, 2, 0.03, NULL, 0.02, NULL, 94.5),
-- TACO 210: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(210, 'Laranja, da terra, crua', 85.4, 51, 215, 1.1, 0.2, NULL, 12.9, 4.0, 0.5, 51, 14, 0.04, 20, 0.1, 1, 173, 0.04, 0.2, NULL, NULL, NULL, 0.07, 0.09, 0.03, NULL, 34.7),
-- TACO 211: colesterol='NA', sodio='Tr', retinol='NA', riboflavina='Tr', niacina='Tr'
(211, 'Laranja, da terra, suco', 89.2, 41, 171, 0.7, 0.1, NULL, 9.6, 1.0, 0.4, 13, 10, 0.02, 15, 0.1, NULL, 145, 0.02, 0.1, NULL, 4, 2, 0.04, NULL, 0.04, NULL, 44.3),
-- TACO 212: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(212, 'Laranja, lima, crua', 87.0, 46, 191, 1.1, 0.1, NULL, 11.5, 1.8, 0.4, 31, 10, 0.05, 15, 0.1, 1, 130, 0.03, 0.1, NULL, NULL, NULL, 0.09, 0.05, 0.04, NULL, 43.5),
-- TACO 213: colesterol='NA', ferro='Tr', sodio='Tr', retinol='NA', re='', rae='', niacina='Tr'
(213, 'Laranja, lima, suco', 89.7, 39, 165, 0.7, 0.1, NULL, 9.2, 0.4, 0.3, 8, 11, 0.02, 16, NULL, NULL, 129, 0.02, 0.0, NULL, NULL, NULL, 0.10, 0.03, 0.04, NULL, 41.3),
-- TACO 214: colesterol='NA', sodio='Tr', retinol='NA', niacina='Tr'
(214, 'Laranja, pêra, crua', 89.6, 37, 154, 1.0, 0.1, NULL, 8.9, 0.8, 0.3, 22, 9, 0.05, 23, 0.1, NULL, 163, 0.03, 0.1, NULL, 1, 0, 0.07, 0.02, 0.02, NULL, 53.7),
-- TACO 215: colesterol='NA', fibra_g='Tr', ferro='Tr', sodio='Tr', zinco='Tr', retinol='NA', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(215, 'Laranja, pêra, suco', 91.3, 33, 137, 0.7, 0.1, NULL, 7.6, NULL, 0.3, 7, 8, 0.03, 14, NULL, NULL, 149, 0.01, NULL, NULL, 1, 1, NULL, NULL, NULL, NULL, 73.3),
-- TACO 216: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(216, 'Laranja, valência, crua', 86.9, 46, 193, 0.8, 0.2, NULL, 11.7, 1.7, 0.4, 34, 14, 0.06, 20, 0.1, 1, 158, 0.04, 0.1, NULL, NULL, NULL, 0.07, 0.04, 0.03, NULL, 47.8),
-- TACO 217: colesterol='NA', ferro='Tr', sodio='Tr', zinco='Tr', retinol='NA', tiamina='*', riboflavina='*', niacina='Tr', vitamina_c='*'
(217, 'Laranja, valência, suco', 90.5, 36, 151, 0.5, 0.1, NULL, 8.6, 0.4, 0.3, 9, 10, 0.03, 17, NULL, NULL, 143, 0.02, NULL, NULL, 2, 1, NULL, NULL, 0.03, NULL, NULL),
-- TACO 218: lipidios_g='Tr', colesterol='NA', fibra_g='Tr', sodio='Tr', zinco='', retinol='NA', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(218, 'Limão, cravo, suco', 94.2, 14, 59, 0.3, NULL, NULL, 5.2, NULL, 0.2, 10, 9, 0.03, 11, 0.1, NULL, 120, 0.03, NULL, NULL, 31, 16, NULL, NULL, NULL, NULL, 32.8),
-- TACO 219: colesterol='NA', fibra_g='Tr', sodio='Tr', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(219, 'Limão, galego, suco', 91.8, 22, 93, 0.6, 0.1, NULL, 7.3, NULL, 0.3, 5, 6, 0.01, 13, 0.1, NULL, 113, 0.02, 0.1, NULL, NULL, NULL, NULL, NULL, 0.03, NULL, 34.5),
-- TACO 220: colesterol='NA', retinol='NA', re='', rae='', piridoxina='Tr', niacina='Tr'
(220, 'Limão, tahiti, cru', 87.4, 32, 133, 0.9, 0.1, NULL, 11.1, 1.2, 0.4, 51, 10, 0.07, 24, 0.2, 1, 128, 0.06, 0.2, NULL, NULL, NULL, 0.30, 0.04, NULL, NULL, 38.2),
-- TACO 221: colesterol='NA', zinco='Tr', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(221, 'Maçã, Argentina, com casca, crua', 82.6, 63, 262, 0.2, 0.2, NULL, 16.6, 2.0, 0.3, 3, 5, 0.01, 11, 0.1, 1, 117, 0.03, NULL, NULL, NULL, NULL, 0.05, NULL, NULL, NULL, 1.5),
-- TACO 222: lipidios_g='Tr', colesterol='NA', sodio='Tr', zinco='Tr', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(222, 'Maçã, Fuji, com casca, crua', 84.3, 56, 232, 0.3, NULL, NULL, 15.2, 1.3, 0.2, 2, 2, 0.03, 9, 0.1, NULL, 75, 0.06, NULL, NULL, 4, 2, NULL, NULL, 0.03, NULL, 2.4),
-- TACO 223: colesterol='NA', retinol='NA', niacina='Tr'
(223, 'Macaúba, crua', 41.5, 404, 1692, 2.1, 40.7, NULL, 13.9, 13.4, 1.8, 67, 66, 0.08, 44, 0.8, 1, 306, 0.35, 0.7, NULL, 1020, 510, 0.11, 0.11, 0.03, NULL, 13.4),
-- TACO 224: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(224, 'Mamão, doce em calda, drenado', 45.5, 196, 819, 0.2, 0.1, NULL, 54.0, 1.3, 0.2, 20, 6, 0.02, 4, 0.1, 3, 68, 0.02, 0.1, NULL, NULL, NULL, 0.03, NULL, NULL, NULL, 3.9),
-- TACO 225: colesterol='NA', retinol='NA', piridoxina='Tr', niacina='Tr'
(225, 'Mamão, Formosa, cru', 86.9, 45, 190, 0.8, 0.1, NULL, 11.6, 1.8, 0.6, 25, 17, 0.04, 11, 0.2, 3, 222, 1.36, 0.1, NULL, 148, 74, 0.03, 0.03, NULL, NULL, 78.5),
-- TACO 226: colesterol='NA', retinol='NA', piridoxina='Tr'
(226, 'Mamão, Papaia, cru', 88.6, 40, 168, 0.5, 0.1, NULL, 10.4, 1.0, 0.4, 22, 22, 0.01, 11, 0.2, 2, 126, 0.02, 0.1, NULL, 118, 59, 0.03, 0.04, NULL, 1.03, 82.2),
-- TACO 227: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(227, 'Mamão verde, doce em calda, drenado', 41.9, 209, 876, 0.3, 0.1, NULL, 57.6, 1.2, 0.1, 12, 5, 0.04, 3, 0.2, 5, 9, 0.02, 0.0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 228: colesterol='NA', retinol='NA', niacina='Tr'
(228, 'Manga, Haden, crua', 82.3, 64, 266, 0.4, 0.3, NULL, 16.7, 1.6, 0.4, 12, 8, 0.17, 9, 0.1, 1, 148, 0.10, 0.1, NULL, 162, 81, 0.02, 0.06, 0.05, NULL, 17.4),
-- TACO 229: colesterol='NA', retinol='NA', piridoxina='Tr', niacina='Tr'
(229, 'Manga, Palmer, crua', 79.7, 72, 303, 0.4, 0.2, NULL, 19.4, 1.6, 0.3, 12, 9, 0.05, 14, 0.1, 2, 157, 0.09, 0.1, NULL, 787, 393, 0.09, 0.03, NULL, NULL, 65.5),
-- TACO 230: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', niacina='Tr'
(230, 'Manga, polpa, congelada', 86.5, 48, 202, 0.4, 0.2, NULL, 12.5, 1.1, 0.4, 7, 9, 0.12, 9, 0.1, 7, 131, 0.06, 0.1, NULL, NULL, NULL, NULL, 0.07, 0.03, NULL, 24.9),
-- TACO 231: colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', niacina='Tr'
(231, 'Manga, Tommy Atkins, crua', 85.8, 51, 212, 0.9, 0.2, NULL, 12.8, 2.1, 0.3, 8, 7, 0.34, 14, 0.1, NULL, 138, 0.06, 0.1, NULL, 118, 59, NULL, 0.04, 0.03, NULL, 7.9),
-- TACO 232: colesterol='NA', retinol='NA', tiamina='Tr', niacina='Tr'
(232, 'Maracujá, cru', 82.9, 68, 286, 2.0, 2.1, NULL, 12.3, 1.1, 0.8, 5, 28, 0.12, 51, 0.6, 2, 338, 0.19, 0.4, NULL, 114, 57, NULL, 0.05, 0.05, NULL, 19.8),
-- TACO 233: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', niacina='Tr'
(233, 'Maracujá, polpa, congelada', 88.9, 39, 162, 0.8, 0.2, NULL, 9.6, 0.5, 0.5, 5, 10, 0.07, 15, 0.3, 8, 228, 0.05, 0.2, NULL, NULL, NULL, NULL, 0.09, 0.06, NULL, 7.3),
-- TACO 234: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr'
(234, 'Maracujá, suco concentrado, envasado', 88.9, 42, 176, 0.8, 0.2, NULL, 9.6, 0.4, 0.5, 4, 4, 0.07, 14, 0.3, 22, 201, 0.05, 0.1, NULL, NULL, NULL, NULL, 0.08, 0.05, 1.92, 13.7),
-- TACO 235: lipidios_g='Tr', colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(235, 'Melancia, crua', 90.7, 33, 136, 0.9, NULL, NULL, 8.1, 0.1, 0.3, 8, 10, 0.14, 12, 0.2, NULL, 104, 0.04, 0.1, NULL, 61, 31, NULL, NULL, NULL, NULL, 6.1),
-- TACO 236: lipidios_g='Tr', colesterol='NA', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(236, 'Melão, cru', 91.3, 29, 123, 0.7, NULL, NULL, 7.5, 0.3, 0.5, 3, 6, 0.05, 10, 0.2, 11, 216, 0.04, 0.1, NULL, 2, 1, NULL, NULL, 0.02, NULL, 8.7),
-- TACO 237: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(237, 'Mexerica, Murcote, crua', 83.7, 58, 241, 0.9, 0.1, NULL, 14.9, 3.1, 0.5, 33, 12, 0.05, 19, 0.1, 1, 159, 0.06, 0.1, NULL, NULL, NULL, 0.08, 0.07, 0.05, NULL, 21.8),
-- TACO 238: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(238, 'Mexerica, Rio, crua', 89.6, 37, 154, 0.7, 0.1, NULL, 9.3, 2.7, 0.3, 17, 8, 0.05, 14, 0.1, 2, 125, 0.07, 0.2, NULL, NULL, NULL, 0.03, NULL, NULL, NULL, 112.0),
-- TACO 239: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', tiamina='Tr', niacina='Tr'
(239, 'Morango, cru', 91.5, 30, 126, 0.9, 0.3, NULL, 6.8, 1.7, 0.5, 11, 10, 0.33, 22, 0.3, NULL, 184, 0.06, 0.2, NULL, NULL, NULL, NULL, 0.03, 0.03, NULL, 63.6),
-- TACO 240: lipidios_g='Tr', colesterol='NA', sodio='Tr', retinol='NA', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(240, 'Nêspera, crua', 87.8, 43, 178, 0.3, NULL, NULL, 11.5, 3.0, 0.4, 20, 10, 0.07, 10, 0.1, NULL, 113, 0.12, 0.1, NULL, 170, 85, NULL, NULL, NULL, NULL, 3.2),
-- TACO 241: colesterol='NA', sodio='Tr', retinol='NA'
(241, 'Pequi, cru', 65.9, 205, 858, 2.3, 18.0, NULL, 13.0, 19.0, 0.8, 32, 30, 0.64, 34, 0.3, NULL, 298, 0.21, 1.0, NULL, 60, 30, 0.17, 0.48, 0.06, 2.57, 8.3),
-- TACO 242: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(242, 'Pêra, Park, crua', 83.2, 61, 254, 0.2, 0.2, NULL, 16.1, 3.0, 0.3, 9, 6, 0.04, 12, 0.3, 1, 102, 0.08, 0.1, NULL, NULL, NULL, 0.06, NULL, NULL, NULL, 2.4),
-- TACO 243: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(243, 'Pêra, Williams, crua', 85.0, 53, 223, 0.6, 0.1, NULL, 14.0, 3.0, 0.3, 8, 6, 0.04, 12, 0.1, NULL, 116, 0.07, 0.1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 2.8),
-- TACO 244: lipidios_g='Tr', colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(244, 'Pêssego, Aurora, cru', 89.3, 36, 152, 0.8, NULL, NULL, 9.3, 1.4, 0.5, 3, 4, 0.05, 15, 0.2, NULL, 124, 0.02, 0.1, NULL, NULL, NULL, 0.05, NULL, NULL, NULL, 3.3),
-- TACO 245: lipidios_g='Tr', colesterol='NA', retinol='NA', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(245, 'Pêssego, enlatado, em calda', 82.2, 63, 264, 0.7, NULL, NULL, 16.9, 1.0, 0.2, 4, 4, 0.03, 9, 0.6, 3, 95, 0.04, 0.1, NULL, 48, 24, NULL, NULL, NULL, NULL, NULL),
-- TACO 246: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(246, 'Pinha, crua', 75.0, 88, 370, 1.5, 0.3, NULL, 22.4, 3.4, 0.7, 21, 31, 0.15, 34, 0.2, 1, 283, 0.11, 0.2, NULL, NULL, NULL, 0.12, 0.04, 0.09, NULL, 35.9),
-- TACO 247: colesterol='NA', retinol='NA', piridoxina='Tr', niacina='Tr'
(247, 'Pitanga, crua', 88.3, 41, 173, 0.9, 0.2, NULL, 10.2, 3.2, 0.4, 18, 12, 0.36, 13, 0.4, 2, 113, 0.08, 0.4, NULL, 154, 77, 0.03, 0.10, NULL, NULL, 24.9),
-- TACO 248: colesterol='NA', retinol='NA', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(248, 'Pitanga, polpa, congelada', 94.6, 19, 80, 0.3, 0.1, NULL, 4.8, 0.7, 0.3, 8, 6, 0.05, 12, 0.4, 5, 87, 0.06, 0.1, NULL, 146, 73, NULL, NULL, NULL, NULL, NULL),
-- TACO 249: lipidios_g='Tr', colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(249, 'Romã, crua', 84.0, 56, 233, 0.4, NULL, NULL, 15.1, 0.4, 0.5, 5, 13, 0.13, 40, 0.3, 1, 485, 0.19, 0.7, NULL, NULL, NULL, 0.12, 0.17, 0.05, NULL, 8.1),
-- TACO 250: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(250, 'Tamarindo, cru', 22.0, 276, 1154, 3.2, 0.5, NULL, 72.5, 6.4, 1.9, 37, 59, 0.34, 55, 0.6, 0, 723, 0.29, 0.7, NULL, NULL, NULL, 0.31, NULL, 0.10, NULL, 7.2);
COMMIT;


-- BLOCO 06: alimentos 251 a 300
BEGIN;
INSERT INTO alimento (id_alimento, descricao, umidade_g, energia_kcal, energia_kj, proteina_g, lipidios_g, colesterol, carboidratos_g, fibra_g, cinzas, calcio, magnesio, manganes, fosforo, ferro, sodio, potassio, cobre, zinco, retinol, re, rae, tiamina, riboflavina, piridoxina, niacina, vitamina_c) VALUES
-- TACO 251: colesterol='NA', sodio='Tr', zinco='Tr', retinol='NA', niacina='Tr'
(251, 'Tangerina, Poncã, crua', 89.2, 38, 158, 0.8, 0.1, NULL, 9.6, 0.9, 0.3, 13, 8, 0.04, 12, 0.1, NULL, 131, 0.03, NULL, NULL, 47, 24, 0.06, 0.02, 0.02, NULL, 48.8),
-- TACO 252: lipidios_g='Tr', colesterol='NA', fibra_g='Tr', ferro='Tr', sodio='Tr', zinco='Tr', retinol='NA', riboflavina='Tr', niacina='Tr'
(252, 'Tangerina, Poncã, suco', 90.4, 36, 151, 0.5, NULL, NULL, 8.8, NULL, 0.3, 4, 6, 0.02, 9, NULL, NULL, 119, 0.02, NULL, NULL, 51, 26, 0.06, NULL, 0.03, NULL, 41.8),
-- TACO 253: colesterol='NA', retinol='NA', riboflavina='Tr', niacina='Tr'
(253, 'Tucumã, cru', 51.3, 262, 1096, 2.1, 19.1, NULL, 26.5, 12.7, 1.1, 46, 121, 0.55, 53, 0.6, 4, 401, 0.39, 0.9, NULL, 2363, 1181, 0.04, NULL, 0.11, NULL, 18.0),
-- TACO 254: lipidios_g='Tr', colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', niacina='Tr'
(254, 'Umbu, cru', 89.3, 37, 155, 0.8, NULL, NULL, 9.4, 2.0, 0.5, 12, 11, 0.03, 13, 0.1, NULL, 152, 0.04, 0.4, NULL, NULL, NULL, 0.05, 0.06, 0.03, NULL, 24.1),
-- TACO 255: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr'
(255, 'Umbu, polpa, congelada', 90.2, 34, 142, 0.5, 0.1, NULL, 8.8, 1.3, 0.4, 11, 8, 0.05, 13, 0.2, 6, 154, 0.04, 0.1, NULL, NULL, NULL, NULL, 0.06, NULL, NULL, 4.0),
-- TACO 256: colesterol='NA', sodio='Tr', zinco='Tr', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(256, 'Uva, Itália, crua', 85.0, 53, 221, 0.7, 0.2, NULL, 13.6, 0.9, 0.6, 7, 5, 0.13, 12, 0.1, NULL, 162, 0.11, NULL, NULL, 5, 3, NULL, NULL, 0.03, NULL, 3.3),
-- TACO 257: colesterol='NA', zinco='Tr', retinol='NA', re='', rae='', piridoxina='Tr', niacina='Tr'
(257, 'Uva, Rubi, crua', 86.1, 49, 205, 0.6, 0.2, NULL, 12.7, 0.9, 0.5, 8, 6, 0.07, 23, 0.2, 8, 159, 0.05, NULL, NULL, NULL, NULL, 0.02, 0.02, NULL, NULL, 1.9),
-- TACO 258: proteina_g='Tr', lipidios_g='Tr', colesterol='NA', retinol='NA', re='', rae='', niacina='Tr'
(258, 'Uva, suco concentrado, envasado', 85.1, 58, 241, NULL, NULL, NULL, 14.7, 0.2, 0.2, 9, 7, 0.20, 10, 0.1, 10, 54, 0.13, 0.1, NULL, NULL, NULL, 0.07, 0.02, 0.05, NULL, 21.0),
-- TACO 259: umidade_g='NA', proteina_g='NA', colesterol='NA', carboidratos_g='NA', fibra_g='NA', cinzas='', calcio='', magnesio='', manganes='', fosforo='', ferro='', sodio='', potassio='', cobre='', zinco='', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(259, 'Azeite, de dendê', NULL, 884, 3699, NULL, 100.0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 260: umidade_g='NA', proteina_g='NA', colesterol='NA', carboidratos_g='NA', fibra_g='NA', cinzas='', calcio='', magnesio='', manganes='', fosforo='', ferro='', sodio='', potassio='', cobre='', zinco='', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(260, 'Azeite, de oliva, extra virgem', NULL, 884, 3699, NULL, 100.0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 261: fibra_g='NA', manganes='Tr', cobre='Tr', zinco='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(261, 'Manteiga, com sal', 15.8, 726, 3037, 0.4, 82.4, 201, 0.1, NULL, 1.4, 9, 1, NULL, 28, 0.2, 579, 15, NULL, NULL, 924, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 262: fibra_g='NA', manganes='Tr', ferro='Tr', zinco='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(262, 'Manteiga, sem sal', 13.6, 758, 3170, 0.4, 86.0, 214, 0.0, NULL, 0.1, 4, 1, NULL, 7, NULL, 4, 5, 0.04, NULL, 1013, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 263: proteina_g='Tr', colesterol='NA', fibra_g='NA', manganes='Tr', cobre='Tr', zinco='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(263, 'Margarina, com óleo hidrogenado, com sal (65% de lipídeos)', 32.2, 596, 2494, NULL, 67.4, NULL, 0.0, NULL, 1.9, 6, 1, NULL, 7, 0.1, 894, 21, NULL, NULL, 462, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 264: proteina_g='Tr', colesterol='NA', fibra_g='NA', manganes='Tr', cobre='Tr', zinco='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(264, 'Margarina, com óleo hidrogenado, sem sal (80% de lipídeos)', 19.6, 723, 3023, NULL, 81.7, NULL, 0.0, NULL, 0.2, 3, 1, NULL, 4, 0.1, 78, 2, NULL, NULL, 534, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 265: proteina_g='Tr', colesterol='NA', fibra_g='NA', manganes='Tr', ferro='Tr', cobre='Tr', zinco='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(265, 'Margarina, com óleo interesterificado, com sal (65%de lipídeos)', 32.0, 594, 2487, NULL, 67.2, NULL, 0.0, NULL, 1.2, 5, 1, NULL, 6, NULL, 561, 15, NULL, NULL, 385, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 266: proteina_g='Tr', colesterol='NA', fibra_g='NA', manganes='Tr', cobre='Tr', zinco='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(266, 'Margarina, com óleo interesterificado, sem sal (65% de lipídeos)', 33.4, 593, 2482, NULL, 67.1, NULL, 0.0, NULL, 0.1, 5, 1, NULL, 7, 0.1, 33, 5, NULL, NULL, 245, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 267: umidade_g='NA', proteina_g='NA', colesterol='NA', carboidratos_g='NA', fibra_g='NA', cinzas='', calcio='', magnesio='', manganes='', fosforo='', ferro='', sodio='', potassio='', cobre='', zinco='', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(267, 'Óleo, de babaçu', NULL, 884, 3699, NULL, 100.0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 268: umidade_g='NA', proteina_g='NA', colesterol='NA', carboidratos_g='NA', fibra_g='NA', cinzas='', calcio='', magnesio='', manganes='', fosforo='', ferro='', sodio='', potassio='', cobre='', zinco='', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(268, 'Óleo, de canola', NULL, 884, 3699, NULL, 100.0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 269: umidade_g='NA', proteina_g='NA', colesterol='NA', carboidratos_g='NA', fibra_g='NA', cinzas='', calcio='', magnesio='', manganes='', fosforo='', ferro='', sodio='', potassio='', cobre='', zinco='', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(269, 'Óleo, de girassol', NULL, 884, 3699, NULL, 100.0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 270: umidade_g='NA', proteina_g='NA', colesterol='NA', carboidratos_g='NA', fibra_g='NA', cinzas='', calcio='', magnesio='', manganes='', fosforo='', ferro='', sodio='', potassio='', cobre='', zinco='', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(270, 'Óleo, de milho', NULL, 884, 3699, NULL, 100.0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 271: umidade_g='NA', proteina_g='NA', colesterol='NA', carboidratos_g='NA', fibra_g='NA', cinzas='', calcio='', magnesio='', manganes='', fosforo='', ferro='', sodio='', potassio='', cobre='', zinco='', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(271, 'Óleo, de pequi', NULL, 884, 3699, NULL, 100.0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 272: umidade_g='NA', proteina_g='NA', colesterol='NA', carboidratos_g='NA', fibra_g='NA', cinzas='', calcio='', magnesio='', manganes='', fosforo='', ferro='', sodio='', potassio='', cobre='', zinco='', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(272, 'Óleo, de soja', NULL, 884, 3699, NULL, 100.0, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 273: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(273, 'Abadejo, filé, congelado, assado', 74.3, 112, 467, 23.5, 1.2, 103, 0.0, NULL, 1.6, 23, 20, NULL, 338, 0.5, 334, 156, 0.03, 0.5, NULL, NULL, NULL, NULL, NULL, NULL, 0.44, NULL),
-- TACO 274: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(274, 'Abadejo, filé, congelado,cozido', 79.7, 91, 381, 19.3, 0.9, 87, 0.0, NULL, 0.9, 17, 16, NULL, 351, 0.3, 189, 146, 0.03, 0.4, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 275: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(275, 'Abadejo, filé, congelado, cru', 86.4, 59, 247, 13.1, 0.4, 31, 0.0, NULL, 0.6, 10, 14, 0.01, 91, 0.1, 79, 148, 0.14, 0.4, NULL, NULL, NULL, 0.04, NULL, NULL, 4.60, NULL),
-- TACO 276: fibra_g='NA', manganes='Tr', cobre='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(276, 'Abadejo, filé, congelado, grelhado', 71.0, 130, 542, 27.6, 1.3, 136, 0.0, NULL, 1.6, 20, 22, NULL, 581, 0.3, 305, 279, NULL, 0.4, 6, 6, 6, 0.03, NULL, NULL, 0.44, NULL),
-- TACO 277: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(277, 'Atum, conserva em óleo', 64.5, 166, 694, 26.2, 6.0, 53, 0.0, NULL, 1.5, 7, 29, NULL, 211, 1.2, 362, 280, 0.04, 0.6, NULL, NULL, NULL, 0.15, 0.03, NULL, 3.17, NULL),
-- TACO 278: fibra_g='NA', manganes='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(278, 'Atum, fresco, cru', 73.1, 118, 492, 25.7, 0.9, 48, 0.0, NULL, 1.3, 7, 32, NULL, 254, 1.3, 30, 308, 0.09, 0.4, 20, 20, 20, NULL, 0.04, NULL, 5.94, NULL),
-- TACO 279: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', piridoxina='Tr', niacina='*', vitamina_c=''
(279, 'Bacalhau, salgado, cru', 47.9, 136, 569, 29.0, 1.3, 139, 0.0, NULL, 22.5, 157, 49, 0.03, 186, 0.9, 13585, 434, 0.09, 0.7, NULL, NULL, NULL, NULL, 0.21, NULL, NULL, NULL),
-- TACO 280: fibra_g='*', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c='Tr'
(280, 'Bacalhau, salgado, refogado', 65.9, 140, 584, 24.0, 3.6, 112, 1.2, NULL, 5.3, 59, 15, NULL, 51, 0.2, 1256, 50, 0.04, 0.6, NULL, NULL, NULL, 0.03, 0.05, NULL, 5.17, NULL),
-- TACO 281: cobre='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(281, 'Cação, posta, com farinha de trigo, frita', 60.6, 208, 872, 25.0, 10.0, 75, 3.1, 0.5, 1.4, 30, 26, 0.06, 462, 1.0, 160, 420, NULL, 0.6, 17, 17, 17, NULL, NULL, NULL, 0.77, NULL),
-- TACO 282: fibra_g='NA', manganes='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(282, 'Cação, posta, cozida', 75.9, 116, 485, 25.6, 0.7, 83, 0.0, NULL, 1.2, 10, 21, NULL, 204, 0.3, 115, 249, 0.03, 0.6, 12, 12, 12, NULL, 0.04, NULL, 9.77, NULL),
-- TACO 283: fibra_g='NA', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(283, 'Cação, posta, crua', 81.4, 83, 349, 17.9, 0.8, 36, 0.0, NULL, 1.2, 9, 19, 0.04, 181, 0.2, 176, 299, 0.13, 0.3, 6, 6, 6, 0.04, NULL, NULL, 1.31, NULL),
-- TACO 284: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(284, 'Camarão, Rio Grande, grande, cozido', 78.7, 90, 377, 19.0, 1.0, 241, 0.0, NULL, 1.7, 90, 19, 0.06, 266, 1.3, 367, 102, 0.17, 1.2, NULL, NULL, NULL, NULL, NULL, NULL, 1.07, NULL),
-- TACO 285: fibra_g='NA', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(285, 'Camarão, Rio Grande, grande, cru', 89.1, 47, 197, 10.0, 0.5, 124, 0.0, NULL, 0.8, 51, 27, 0.04, 234, 0.7, 201, 72, 0.11, 0.7, 20, 20, 20, NULL, NULL, NULL, NULL, NULL),
-- TACO 286: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(286, 'Camarão, Sete Barbas, sem cabeça, com casca, frito', 61.0, 231, 968, 18.4, 15.6, 283, 2.9, NULL, 2.1, 960, 74, 0.38, 337, 2.4, 99, 107, 0.19, 1.1, NULL, NULL, NULL, 0.05, NULL, NULL, 0.35, NULL),
-- TACO 287: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c='Tr'
(287, 'Caranguejo, cozido', 77.0, 83, 346, 18.5, 0.4, 85, 0.0, NULL, 3.5, 357, 52, 0.07, 154, 2.9, 360, 186, 0.72, 5.7, NULL, NULL, NULL, 0.04, 0.31, NULL, 4.17, NULL),
-- TACO 288: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(288, 'Corimba, cru', 75.6, 128, 536, 17.4, 6.0, 40, 0.0, NULL, 1.0, 40, 23, 0.02, 190, 0.5, 47, 317, 0.03, 0.4, NULL, NULL, NULL, NULL, NULL, NULL, 1.87, NULL),
-- TACO 289: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(289, 'Corimbatá, assado', 59.9, 261, 1094, 19.9, 19.6, 80, 0.0, NULL, 1.0, 22, 24, 0.01, 221, 1.0, 40, 326, 0.03, 0.7, NULL, NULL, NULL, 0.13, 0.06, NULL, 2.70, NULL),
-- TACO 290: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(290, 'Corimbatá, cozido', 64.6, 239, 999, 20.1, 16.9, 75, 0.0, NULL, 0.8, 65, 23, 0.02, 185, 0.6, 37, 254, 0.05, 1.0, NULL, NULL, NULL, NULL, NULL, NULL, 2.09, NULL),
-- TACO 291: fibra_g='NA', tiamina='Tr', piridoxina='Tr', niacina='*', vitamina_c=''
(291, 'Corvina de água doce, crua', 79.2, 101, 423, 18.9, 2.2, 73, 0.0, NULL, 1.0, 39, 25, 0.02, 154, 0.3, 45, 293, 0.02, 0.4, 8, 8, 8, NULL, 0.08, NULL, NULL, NULL),
-- TACO 292: fibra_g='NA', calcio='*', piridoxina='Tr', vitamina_c=''
(292, 'Corvina do mar, crua', 79.4, 94, 392, 18.6, 1.6, 67, 0.0, NULL, 1.1, NULL, 24, 0.01, 183, 0.4, 68, 339, 0.03, 0.4, 65, 65, 65, 0.12, 0.05, NULL, 2.62, NULL),
-- TACO 293: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(293, 'Corvina grande, assada', 69.0, 147, 613, 26.8, 3.6, 117, 0.0, NULL, 1.3, 60, 24, 0.03, 176, 0.5, 85, 291, 0.02, 0.7, NULL, NULL, NULL, 0.11, 0.10, NULL, 4.23, NULL),
-- TACO 294: fibra_g='NA', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(294, 'Corvina grande, cozida', 73.6, 100, 419, 23.4, 2.6, 123, 0.0, NULL, 0.9, 69, 22, 0.02, 164, 0.6, 68, 194, 0.03, 0.7, 6, 6, 6, NULL, 0.03, NULL, 0.77, NULL),
-- TACO 295: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(295, 'Dourada de água doce, fresca', 76.2, 131, 549, 18.8, 5.6, 52, 0.0, NULL, 1.1, 12, 26, 0.01, 189, 0.2, 40, 393, 0.02, 0.5, NULL, NULL, NULL, NULL, NULL, NULL, 3.70, NULL),
-- TACO 296: fibra_g='NA', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(296, 'Lambari, congelado, cru', 71.9, 131, 547, 16.8, 6.5, 159, 0.0, NULL, 3.6, 1181, 45, 0.28, 696, 0.9, 48, 244, 0.09, 3.3, 4, 4, 4, 0.05, NULL, NULL, 3.30, NULL),
-- TACO 297: fibra_g='NA', vitamina_c=''
(297, 'Lambari, congelado, frito', 40.1, 327, 1368, 28.4, 22.8, 246, 0.0, NULL, 6.2, 1881, 66, 0.34, 1067, 0.8, 65, 331, 0.31, 5.6, 9, 9, 9, 0.25, 0.03, 0.04, 8.93, NULL),
-- TACO 298: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', vitamina_c=''
(298, 'Lambari, fresco, cru', 72.2, 152, 634, 15.7, 9.4, 144, 0.0, NULL, 2.2, 590, 32, 0.41, 441, 0.6, 41, 207, 0.05, 2.4, NULL, NULL, NULL, NULL, 0.03, 0.07, 1.86, NULL),
-- TACO 299: piridoxina='Tr', vitamina_c=''
(299, 'Manjuba, com farinha de trigo, frita', 41.3, 344, 1437, 23.5, 22.6, 282, 10.2, 0.4, 2.4, 763, 47, 0.36, 578, 3.0, 37, 319, 0.15, 3.8, 30, 30, 30, 0.05, 0.07, NULL, 0.79, NULL),
-- TACO 300: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(300, 'Manjuba, frita', 40.7, 349, 1462, 30.1, 24.5, 270, 0.0, NULL, 4.2, 575, 32, 0.21, 735, 0.9, 41, 318, 0.14, 3.2, 12, 12, 12, 0.03, 0.03, NULL, 7.27, NULL);
COMMIT;


-- BLOCO 07: alimentos 301 a 350
BEGIN;
INSERT INTO alimento (id_alimento, descricao, umidade_g, energia_kcal, energia_kj, proteina_g, lipidios_g, colesterol, carboidratos_g, fibra_g, cinzas, calcio, magnesio, manganes, fosforo, ferro, sodio, potassio, cobre, zinco, retinol, re, rae, tiamina, riboflavina, piridoxina, niacina, vitamina_c) VALUES
-- TACO 301: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(301, 'Merluza, filé, assado', 70.7, 122, 510, 26.6, 0.9, 91, 0.0, NULL, 1.2, 36, 20, 0.03, 273, 0.4, 120, 364, 0.03, 0.9, NULL, NULL, NULL, 0.05, NULL, NULL, 7.97, NULL),
-- TACO 302: fibra_g='NA', cobre='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(302, 'Merluza, filé, cru', 82.1, 89, 373, 16.6, 2.0, 57, 0.0, NULL, 1.1, 20, 27, 0.01, 185, 0.2, 80, 340, NULL, 0.3, NULL, NULL, NULL, NULL, NULL, NULL, 1.34, NULL),
-- TACO 303: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(303, 'Merluza, filé, frito', 63.5, 192, 802, 26.9, 8.5, 109, 0.0, NULL, 1.5, 36, 38, 0.02, 279, 0.4, 90, 447, 0.03, 0.6, NULL, NULL, NULL, 0.05, NULL, NULL, 0.77, NULL),
-- TACO 304: fibra_g='NA', cobre='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(304, 'Pescada, branca, crua', 79.6, 111, 464, 16.3, 4.6, 51, 0.0, NULL, 0.9, 16, 19, 0.01, 136, 0.2, 76, 261, NULL, 0.3, 3, 3, 3, NULL, 0.04, NULL, 0.60, NULL),
-- TACO 305: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(305, 'Pescada, branca, frita', 57.0, 223, 933, 27.4, 11.8, 165, 0.0, NULL, 3.2, 378, 30, 0.06, 504, 0.5, 107, 355, 0.08, 1.1, 39, 39, 39, 0.08, 0.11, NULL, 8.07, NULL),
-- TACO 306: fibra_g='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(306, 'Pescada, filé, com farinha de trigo, frito', 53.2, 283, 1186, 21.4, 19.1, 73, 5.0, NULL, 1.2, 26, 28, 0.07, 216, 0.9, 91, 216, 0.03, 0.4, 18, 18, 18, NULL, 0.03, NULL, 0.60, NULL),
-- TACO 307: fibra_g='NA', cobre='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(307, 'Pescada, filé, cru', 79.5, 107, 449, 16.7, 4.0, 65, 0.0, NULL, 0.9, 14, 23, 0.01, 141, 0.2, 77, 253, NULL, 0.3, 48, 48, 48, NULL, 0.05, NULL, 3.10, NULL),
-- TACO 308: fibra_g='NA', manganes='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(308, 'Pescada, filé, frito', 66.8, 154, 645, 28.6, 3.6, 81, 0.0, NULL, 1.7, 10, 21, NULL, 204, 0.3, 115, 249, 0.03, 0.6, 4, 4, 4, 0.14, NULL, NULL, 8.87, NULL),
-- TACO 309: re='', rae='', tiamina='Tr', piridoxina='Tr'
(309, 'Pescada, filé, molho escabeche', 74.5, 142, 594, 11.8, 8.0, 43, 5.0, 0.8, 0.7, 20, 18, 0.08, 105, 1.5, 51, 208, 0.36, 0.3, 19, NULL, NULL, NULL, 0.03, NULL, 1.10, 6.9),
-- TACO 310: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(310, 'Pescadinha, crua', 80.6, 76, 320, 15.5, 1.1, 84, 0.0, NULL, 2.0, 332, 34, 0.07, 327, 0.5, 120, 304, 0.10, 0.6, NULL, NULL, NULL, 0.08, NULL, NULL, 6.60, NULL),
-- TACO 311: fibra_g='NA', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(311, 'Pintado, assado', 57.0, 192, 801, 36.5, 4.0, 126, 0.0, NULL, 2.0, 114, 42, 0.08, 332, 0.8, 81, 527, 0.04, 2.1, 7, 7, 7, 0.03, NULL, NULL, 6.63, NULL),
-- TACO 312: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(312, 'Pintado, cru', 80.3, 91, 381, 18.6, 1.3, 50, 0.0, NULL, 1.1, 12, 24, 0.01, 174, 0.2, 43, 294, 0.03, 0.4, NULL, NULL, NULL, NULL, NULL, NULL, 4.95, NULL),
-- TACO 313: fibra_g='NA', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(313, 'Pintado, grelhado', 65.5, 152, 637, 30.8, 2.3, 99, 0.0, NULL, 1.6, 69, 27, 0.03, 237, 0.5, 53, 360, 0.04, 0.8, 5, 5, 5, 0.03, NULL, NULL, 2.87, NULL),
-- TACO 314: fibra_g='NA', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(314, 'Porquinho, cru', 79.2, 93, 389, 20.5, 0.6, 49, 0.0, NULL, 1.3, 26, 24, 0.05, 207, 0.4, 67, 313, 0.04, 0.7, 5, 5, 5, NULL, NULL, NULL, 1.19, NULL),
-- TACO 315: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(315, 'Salmão, filé, com pele, fresco, grelhado', 60.9, 229, 957, 23.9, 14.0, 85, 0.0, NULL, 1.3, 29, 28, 0.02, 300, 0.5, 85, 384, 0.04, 0.6, NULL, NULL, NULL, 0.13, 0.06, NULL, 5.35, NULL),
-- TACO 316: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(316, 'Salmão, sem pele, fresco, cru', 69.0, 170, 710, 19.3, 9.7, 53, 0.0, NULL, 1.2, 9, 27, NULL, 259, 0.2, 64, 376, 0.02, 0.3, NULL, NULL, NULL, 0.20, 0.03, NULL, 3.21, NULL),
-- TACO 317: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(317, 'Salmão, sem pele, fresco, grelhado', 58.1, 243, 1015, 26.1, 14.5, 73, 0.0, NULL, 1.6, 15, 38, 0.01, 352, 0.4, 96, 518, 0.04, 0.5, NULL, NULL, NULL, 0.23, 0.03, NULL, 6.30, NULL),
-- TACO 318: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(318, 'Sardinha, assada', 60.1, 164, 688, 32.2, 3.0, 109, 0.0, NULL, 4.4, 438, 51, 0.24, 578, 1.3, 74, 574, 0.14, 1.8, NULL, NULL, NULL, 0.06, NULL, NULL, 5.83, NULL),
-- TACO 319: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(319, 'Sardinha, conserva em óleo', 55.1, 285, 1192, 15.9, 24.0, 73, 0.0, NULL, 2.9, 550, 35, 0.11, 496, 3.5, 666, 367, 0.03, 1.6, NULL, NULL, NULL, 0.42, 0.04, NULL, 6.55, NULL),
-- TACO 320: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(320, 'Sardinha, frita', 48.5, 257, 1075, 33.4, 12.7, 103, 0.0, NULL, 4.3, 482, 39, 0.25, 629, 1.1, 60, 460, 0.14, 1.6, NULL, NULL, NULL, 0.06, NULL, NULL, 7.10, NULL),
-- TACO 321: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(321, 'Sardinha, inteira, crua', 76.6, 114, 477, 21.1, 2.7, 61, 0.0, NULL, 1.6, 167, 29, 0.10, 294, 1.3, 60, 312, 0.13, 1.3, NULL, NULL, NULL, NULL, 0.07, NULL, 7.70, NULL),
-- TACO 322: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(322, 'Tucunaré, filé, congelado, cru', 79.9, 88, 367, 18.0, 1.2, 47, 0.0, NULL, 1.0, 19, 26, 0.01, 168, 0.3, 57, 288, 0.10, 0.4, NULL, NULL, NULL, NULL, 0.05, NULL, 0.90, NULL),
-- TACO 323: fibra_g='NA', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(323, 'Apresuntado', 73.7, 129, 539, 13.5, 6.7, 38, 2.9, NULL, 3.3, 23, 15, 0.04, 225, 0.9, 943, 270, 0.03, 1.6, NULL, NULL, NULL, 0.62, 0.04, NULL, 0.70, NULL),
-- TACO 324: colesterol='Tr', ferro='Tr', cobre='Tr', zinco='Tr', retinol='Tr', re='', rae='', niacina='Tr', vitamina_c=''
(324, 'Caldo de carne, tablete', 2.9, 241, 1007, 7.8, 16.6, NULL, 15.1, 0.6, 57.6, 129, 22, 0.02, 123, NULL, 22180, 218, NULL, NULL, NULL, NULL, NULL, 0.70, 0.07, 0.27, NULL, NULL),
-- TACO 325: cobre='Tr', retinol='Tr', re='', rae='', piridoxina='Tr', niacina='*', vitamina_c=''
(325, 'Caldo de galinha, tablete', 3.4, 251, 1052, 6.3, 20.4, 2, 10.6, 11.8, 59.3, 16, 13, 0.13, 48, 0.7, 22300, 68, NULL, 0.3, NULL, NULL, NULL, 0.05, 0.04, NULL, NULL, NULL),
-- TACO 326: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(326, 'Carne, bovina, acém, moído, cozido', 61.6, 212, 889, 26.7, 10.9, 103, 0.0, NULL, 0.8, 4, 17, 0.01, 164, 2.7, 52, 256, 0.06, 8.1, NULL, NULL, NULL, NULL, 0.32, NULL, 1.76, NULL),
-- TACO 327: fibra_g='NA', manganes='Tr', vitamina_c=''
(327, 'Carne, bovina, acém, moído, cru', 72.7, 137, 571, 19.4, 5.9, 58, 0.0, NULL, 0.9, 3, 14, NULL, 158, 1.8, 49, 237, 0.08, 6.3, 2, 2, 2, 0.15, 0.21, 0.03, 4.33, NULL),
-- TACO 328: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', vitamina_c=''
(328, 'Carne, bovina, acém, sem gordura, cozido', 60.4, 215, 898, 27.3, 10.9, 107, 0.0, NULL, 0.8, 7, 14, NULL, 164, 2.4, 56, 254, 0.07, 8.0, NULL, NULL, NULL, NULL, 0.04, 0.07, 1.63, NULL),
-- TACO 329: fibra_g='NA', manganes='Tr', piridoxina='Tr', vitamina_c=''
(329, 'Carne, bovina, acém, sem gordura, cru', 71.5, 144, 603, 20.8, 6.1, 53, 0.0, NULL, 1.0, 5, 13, NULL, 144, 1.5, 50, 234, 0.04, 5.2, 2, 2, 2, 0.12, 0.12, NULL, 2.33, NULL),
-- TACO 330: fibra_g='*', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(330, 'Carne, bovina, almôndegas, cruas', 64.3, 189, 792, 12.3, 11.2, 34, 9.8, NULL, 2.4, 22, 24, 0.17, 145, 1.6, 621, 328, 0.15, 2.3, NULL, NULL, NULL, 0.11, 0.04, NULL, 2.20, NULL),
-- TACO 331: fibra_g='*', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(331, 'Carne, bovina, almôndegas, fritas', 48.1, 272, 1137, 18.2, 15.8, 36, 14.3, NULL, 3.7, 27, 48, 0.41, 244, 1.9, 1030, 536, 0.19, 2.6, NULL, NULL, NULL, 0.13, 0.07, NULL, 6.60, NULL),
-- TACO 332: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(332, 'Carne, bovina, bucho, cozido', 74.1, 133, 557, 21.6, 4.5, 245, 0.0, NULL, 0.3, 13, 7, 0.01, 63, 0.6, 38, 70, 0.05, 2.5, NULL, NULL, NULL, NULL, NULL, NULL, 2.18, NULL),
-- TACO 333: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(333, 'Carne, bovina, bucho, cru', 75.0, 137, 574, 20.5, 5.5, 145, 0.0, NULL, 0.4, 9, 6, 0.01, 61, 0.5, 45, 85, 0.06, 2.1, NULL, NULL, NULL, NULL, NULL, NULL, 2.13, NULL),
-- TACO 334: fibra_g='NA', vitamina_c=''
(334, 'Carne, bovina, capa de contra-filé, com gordura, crua', 64.8, 217, 908, 19.2, 15.0, 63, 0.0, NULL, 0.9, 6, 17, 0.01, 144, 1.5, 58, 267, 0.06, 3.5, 4, 4, 4, 0.09, 0.09, 0.12, 1.55, NULL),
-- TACO 335: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(335, 'Carne, bovina, capa de contra-filé, com gordura, grelhada', 47.9, 312, 1304, 30.7, 20.0, 120, 0.0, NULL, 1.1, 7, 18, NULL, 214, 2.6, 81, 323, 0.13, 6.2, NULL, NULL, NULL, NULL, 0.06, NULL, 1.74, NULL),
-- TACO 336: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(336, 'Carne, bovina, capa de contra-filé, sem gordura, crua', 73.0, 131, 548, 21.5, 4.3, 58, 0.0, NULL, 1.0, 6, 20, NULL, 178, 2.0, 79, 325, 0.06, 4.6, NULL, NULL, NULL, NULL, 0.04, NULL, 1.81, NULL),
-- TACO 337: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(337, 'Carne, bovina, capa de contra-filé, sem gordura, grelhada', 53.7, 239, 1002, 35.1, 10.0, 80, 0.0, NULL, 1.3, 9, 26, 0.01, 287, 2.8, 83, 385, 0.12, 7.6, NULL, NULL, NULL, 0.03, 0.08, NULL, 1.86, NULL),
-- TACO 338: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(338, 'Carne, bovina, charque, cozido', 45.8, 263, 1099, 36.4, 11.9, 113, 0.0, NULL, 3.6, 15, 13, 0.02, 101, 3.5, 1443, 90, 0.07, 6.1, NULL, NULL, NULL, 0.05, 0.07, NULL, 1.50, NULL),
-- TACO 339: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(339, 'Carne, bovina, charque, cru', 44.5, 249, 1041, 22.7, 16.8, 81, 0.0, NULL, 14.5, 15, 13, NULL, 122, 1.5, 5875, 236, 0.03, 3.9, NULL, NULL, NULL, 0.12, 0.07, NULL, 1.63, NULL),
-- TACO 340: re='', rae='', piridoxina='Tr', vitamina_c=''
(340, 'Carne, bovina, contra-filé, à milanesa', 42.2, 352, 1471, 20.6, 24.0, 99, 12.2, 0.4, 1.1, 15, 27, 0.27, 203, 2.9, 77, 271, 0.10, 2.9, 15, NULL, NULL, 0.07, 0.04, NULL, 3.02, NULL),
-- TACO 341: fibra_g='NA', manganes='Tr', piridoxina='Tr', vitamina_c=''
(341, 'Carne, bovina, contra-filé de costela, cru', 66.4, 202, 847, 19.8, 13.1, 52, 0.0, NULL, 1.0, 3, 14, NULL, 164, 1.6, 39, 245, 0.04, 4.4, 3, 3, 3, 0.14, 0.08, NULL, 2.68, NULL),
-- TACO 342: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', vitamina_c=''
(342, 'Carne, bovina, contra-filé de costela, grelhado', 52.2, 275, 1150, 29.9, 16.3, 98, 0.0, NULL, 1.2, 4, 24, 0.01, 252, 2.8, 51, 383, 0.08, 6.7, NULL, NULL, NULL, NULL, 0.19, 0.17, 2.75, NULL),
-- TACO 343: fibra_g='NA', vitamina_c=''
(343, 'Carne, bovina, contra-filé, com gordura, cru', 65.7, 206, 861, 21.2, 12.8, 73, 0.0, NULL, 0.9, 4, 18, 0.01, 164, 1.3, 44, 285, 0.04, 2.8, 4, 4, 4, 0.11, 0.08, 0.03, 3.79, NULL),
-- TACO 344: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', vitamina_c=''
(344, 'Carne, bovina, contra-filé, com gordura, grelhado', 51.7, 278, 1163, 32.4, 15.5, 144, 0.0, NULL, 1.2, 4, 19, NULL, 219, 2.4, 57, 352, 0.09, 4.8, NULL, NULL, NULL, NULL, 0.18, 0.13, 4.91, NULL),
-- TACO 345: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(345, 'Carne, bovina, contra-filé, sem gordura, cru', 69.1, 157, 655, 24.0, 6.0, 59, 0.0, NULL, 1.0, 4, 21, NULL, 184, 1.7, 53, 335, 0.05, 3.2, NULL, NULL, NULL, NULL, 0.20, NULL, 4.64, NULL),
-- TACO 346: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', vitamina_c=''
(346, 'Carne, bovina, contra-filé, sem gordura, grelhado', 57.5, 194, 810, 35.9, 4.5, 102, 0.0, NULL, 1.3, 5, 21, NULL, 241, 2.4, 58, 386, 0.09, 5.1, NULL, NULL, NULL, NULL, 0.17, 0.16, 4.93, NULL),
-- TACO 347: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', vitamina_c=''
(347, 'Carne, bovina, costela, assada', 43.2, 373, 1561, 28.8, 27.7, 95, 0.0, NULL, 1.0, 28, 20, NULL, 179, 2.2, 92, 270, 0.08, 5.5, NULL, NULL, NULL, NULL, 0.08, 0.35, 0.56, NULL),
-- TACO 348: fibra_g='NA', calcio='*', manganes='Tr', cobre='Tr', piridoxina='Tr', vitamina_c=''
(348, 'Carne, bovina, costela, crua', 52.7, 358, 1497, 16.7, 31.8, 44, 0.0, NULL, 0.9, NULL, 12, NULL, 130, 1.2, 70, 151, NULL, 2.7, 5, 5, 5, 0.12, 0.11, NULL, 5.99, NULL),
-- TACO 349: fibra_g='NA', manganes='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(349, 'Carne, bovina, coxão duro, sem gordura, cozido', 58.5, 217, 906, 31.9, 8.9, 71, 0.0, NULL, 0.9, 4, 14, NULL, 189, 1.7, 41, 252, 0.07, 5.0, 2, 2, 2, NULL, NULL, NULL, 3.26, NULL),
-- TACO 350: fibra_g='NA', manganes='Tr', piridoxina='Tr', vitamina_c=''
(350, 'Carne, bovina, coxão duro, sem gordura, cru', 69.8, 148, 619, 21.5, 6.2, 60, 0.0, NULL, 1.1, 3, 21, NULL, 189, 1.9, 49, 358, 0.05, 2.8, 2, 2, 2, 0.12, 0.20, NULL, 4.38, NULL);
COMMIT;


-- BLOCO 08: alimentos 351 a 400
BEGIN;
INSERT INTO alimento (id_alimento, descricao, umidade_g, energia_kcal, energia_kj, proteina_g, lipidios_g, colesterol, carboidratos_g, fibra_g, cinzas, calcio, magnesio, manganes, fosforo, ferro, sodio, potassio, cobre, zinco, retinol, re, rae, tiamina, riboflavina, piridoxina, niacina, vitamina_c) VALUES
-- TACO 351: fibra_g='NA', manganes='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(351, 'Carne, bovina, coxão mole, sem gordura, cozido', 58.0, 219, 915, 32.4, 8.9, 84, 0.0, NULL, 1.2, 4, 13, NULL, 183, 2.6, 44, 239, 0.11, 4.7, 2, 2, 2, NULL, NULL, NULL, 4.09, NULL),
-- TACO 352: fibra_g='NA', manganes='Tr', piridoxina='Tr', vitamina_c=''
(352, 'Carne, bovina, coxão mole, sem gordura, cru', 68.6, 169, 707, 21.2, 8.7, 84, 0.0, NULL, 1.0, 3, 21, NULL, 175, 1.9, 61, 335, 0.05, 2.6, 3, 3, 3, 0.12, 0.19, NULL, 2.32, NULL),
-- TACO 353: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', vitamina_c=''
(353, 'Carne, bovina, cupim, assado', 48.4, 330, 1381, 28.6, 23.0, 91, 0.0, NULL, 1.0, 8, 18, NULL, 212, 2.7, 72, 321, 0.08, 5.3, NULL, NULL, NULL, NULL, 0.08, 0.14, 2.16, NULL),
-- TACO 354: fibra_g='NA', manganes='Tr', vitamina_c=''
(354, 'Carne, bovina, cupim, cru', 64.8, 221, 926, 19.5, 15.3, 51, 0.0, NULL, 0.9, 4, 13, NULL, 220, 1.1, 47, 151, 0.03, 2.4, 3, 3, 3, 0.11, 0.05, 0.03, 3.33, NULL),
-- TACO 355: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(355, 'Carne, bovina, fígado, cru', 71.3, 141, 590, 20.7, 5.4, 393, 1.1, NULL, 1.5, 4, 12, 0.26, 334, 5.6, 76, 265, 9.01, 3.5, 7937, 7937, 7937, 0.14, 0.90, NULL, 10.66, NULL),
-- TACO 356: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(356, 'Carne, bovina, fígado, grelhado', 55.0, 225, 942, 29.9, 9.0, 601, 4.2, NULL, 2.0, 6, 10, 0.22, 420, 5.8, 82, 309, 12.58, 4.0, 14574, 14574, 14574, 0.21, 2.69, NULL, 11.92, NULL),
-- TACO 357: fibra_g='NA', vitamina_c=''
(357, 'Carne, bovina, filé mingnon, sem gordura, cru', 71.9, 143, 598, 21.6, 5.6, 55, 0.0, NULL, 1.1, 3, 21, 0.01, 193, 1.9, 49, 322, 0.08, 2.8, 4, 4, 4, 0.12, 0.10, 0.04, 1.78, NULL),
-- TACO 358: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', vitamina_c=''
(358, 'Carne, bovina, filé mingnon, sem gordura, grelhado', 57.0, 220, 919, 32.8, 8.8, 103, 0.0, NULL, 1.3, 4, 28, 0.02, 308, 2.9, 58, 326, 0.14, 4.1, NULL, NULL, NULL, 0.03, 0.08, 0.05, 4.27, NULL),
-- TACO 359: fibra_g='NA', manganes='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(359, 'Carne, bovina, flanco, sem gordura, cozido', 62.0, 196, 818, 29.4, 7.8, 62, 0.0, NULL, 0.9, 4, 14, NULL, 181, 2.8, 42, 249, 0.07, 5.6, 2, 2, 2, NULL, NULL, NULL, 2.32, NULL),
-- TACO 360: fibra_g='NA', manganes='Tr', piridoxina='Tr', vitamina_c=''
(360, 'Carne, bovina, flanco, sem gordura, cru', 72.1, 141, 592, 20.0, 6.2, 50, 0.0, NULL, 1.0, 3, 18, NULL, 167, 1.6, 54, 324, 0.05, 4.5, 2, 2, 2, 0.11, 0.16, NULL, 3.28, NULL),
-- TACO 361: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', vitamina_c=''
(361, 'Carne, bovina, fraldinha, com gordura, cozida', 49.7, 338, 1416, 24.2, 26.0, 65, 0.0, NULL, 0.7, 3, 14, NULL, 161, 2.0, 39, 207, 0.07, 6.5, NULL, NULL, NULL, NULL, 0.05, 0.07, 1.61, NULL),
-- TACO 362: fibra_g='NA', vitamina_c=''
(362, 'Carne, bovina, fraldinha, com gordura, crua', 65.4, 221, 924, 17.6, 16.1, 54, 0.0, NULL, 0.9, 3, 16, 0.00, 131, 1.5, 51, 274, 0.04, 4.2, 5, 5, 5, 0.08, 0.07, 0.03, 3.56, NULL),
-- TACO 363: fibra_g='NA', manganes='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(363, 'Carne, bovina, lagarto, cozido', 57.6, 222, 931, 32.9, 9.1, 56, 0.0, NULL, 0.9, 4, 13, NULL, 167, 1.9, 48, 254, 0.05, 7.0, 3, 3, 3, NULL, NULL, NULL, 2.55, NULL),
-- TACO 364: fibra_g='NA', manganes='Tr', vitamina_c=''
(364, 'Carne, bovina, lagarto, cru', 71.0, 135, 564, 20.5, 5.2, 56, 0.0, NULL, 1.1, 3, 20, NULL, 185, 1.3, 54, 362, 0.05, 2.4, 2, 2, 2, 0.10, 0.14, 0.03, 2.19, NULL),
-- TACO 365: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(365, 'Carne, bovina, língua, cozida', 53.4, 315, 1318, 21.4, 24.8, 105, 0.0, NULL, 0.7, 6, 12, 0.01, 136, 2.1, 59, 175, 0.08, 4.1, NULL, NULL, NULL, NULL, 0.08, NULL, 1.83, NULL),
-- TACO 366: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(366, 'Carne, bovina, língua, crua', 65.0, 215, 901, 17.1, 15.8, 118, 0.0, NULL, 0.8, 5, 15, 0.02, 164, 1.7, 73, 251, 0.09, 2.9, NULL, NULL, NULL, 0.05, 0.04, NULL, 1.18, NULL),
-- TACO 367: fibra_g='NA', manganes='Tr', vitamina_c=''
(367, 'Carne, bovina, maminha, crua', 70.0, 153, 639, 20.9, 7.0, 51, 0.0, NULL, 1.0, 3, 16, NULL, 181, 1.1, 37, 274, 0.03, 3.5, 3, 3, 3, 0.12, 0.08, 0.03, 4.27, NULL),
-- TACO 368: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', vitamina_c=''
(368, 'Carne, bovina, maminha, grelhada', 65.3, 153, 641, 30.7, 2.4, 88, 0.0, NULL, 1.4, 4, 21, NULL, 237, 2.4, 58, 386, 0.08, 5.6, NULL, NULL, NULL, NULL, 0.04, 0.13, 1.46, NULL),
-- TACO 369: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(369, 'Carne, bovina, miolo de alcatra, sem gordura, cru', 69.5, 163, 681, 21.6, 7.8, 60, 0.0, NULL, 1.0, 3, 20, 0.01, 165, 2.0, 43, 299, 0.06, 3.0, 4, 4, 4, 0.12, 0.07, NULL, 3.59, NULL),
-- TACO 370: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', vitamina_c=''
(370, 'Carne, bovina, miolo de alcatra, sem gordura, grelhado', 52.4, 241, 1010, 31.9, 11.6, 92, 0.0, NULL, 1.2, 5, 26, 0.02, 279, 3.2, 52, 385, 0.11, 4.8, NULL, NULL, NULL, 0.03, 0.05, 0.05, 4.66, NULL),
-- TACO 371: fibra_g='NA', manganes='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(371, 'Carne, bovina, músculo, sem gordura, cozido', 62.8, 194, 811, 31.2, 6.7, 56, 0.0, NULL, 0.9, 5, 13, NULL, 176, 2.4, 62, 253, 0.08, 6.4, 2, 2, 2, NULL, NULL, NULL, 1.97, NULL),
-- TACO 372: fibra_g='NA', manganes='Tr', vitamina_c=''
(372, 'Carne, bovina, músculo, sem gordura, cru', 72.4, 142, 592, 21.6, 5.5, 51, 0.0, NULL, 1.0, 4, 17, NULL, 162, 1.9, 66, 296, 0.05, 3.7, 2, 2, 2, 0.09, 0.19, 0.04, 2.79, NULL),
-- TACO 373: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', vitamina_c=''
(373, 'Carne, bovina, paleta, com gordura, crua', 70.6, 159, 664, 21.4, 7.5, 58, 0.0, NULL, 0.9, 4, 14, NULL, 158, 1.8, 65, 250, 0.08, 3.7, NULL, NULL, NULL, NULL, 0.04, 0.02, 0.91, NULL),
-- TACO 374: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(374, 'Carne, bovina, paleta, sem gordura, cozida', 62.9, 194, 810, 29.7, 7.4, 56, 0.0, NULL, 0.8, 6, 18, NULL, 197, 2.2, 58, 250, 0.10, 6.8, NULL, NULL, NULL, 0.03, 0.04, NULL, 2.16, NULL),
-- TACO 375: fibra_g='NA', manganes='Tr', piridoxina='Tr', vitamina_c=''
(375, 'Carne, bovina, paleta, sem gordura, crua', 72.1, 141, 590, 21.0, 5.7, 42, 0.0, NULL, 1.0, 4, 18, NULL, 163, 1.9, 66, 319, 0.05, 3.3, 3, 3, 3, 0.13, 0.21, NULL, 2.67, NULL),
-- TACO 376: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(376, 'Carne, bovina, patinho, sem gordura, cru', 72.9, 133, 558, 21.7, 4.5, 56, 0.0, NULL, 1.0, 3, 20, 0.01, 170, 1.8, 49, 318, 0.05, 4.5, 2, 2, 2, 0.11, 0.08, NULL, 3.61, NULL),
-- TACO 377: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(377, 'Carne, bovina, patinho, sem gordura, grelhado', 55.2, 219, 917, 35.9, 7.3, 126, 0.0, NULL, 1.3, 5, 27, 0.02, 289, 3.0, 60, 421, 0.12, 8.1, NULL, NULL, NULL, 0.04, 0.03, NULL, 3.01, NULL),
-- TACO 378: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(378, 'Carne, bovina, peito, sem gordura, cozido', 51.2, 338, 1416, 22.2, 27.0, 100, 0.0, NULL, 0.7, 4, 14, NULL, 136, 1.6, 56, 204, 0.05, 3.9, NULL, NULL, NULL, NULL, 0.30, NULL, 4.54, NULL),
-- TACO 379: fibra_g='NA', manganes='Tr', vitamina_c=''
(379, 'Carne, bovina, peito, sem gordura, cru', 61.5, 259, 1085, 17.6, 20.4, 59, 0.0, NULL, 0.9, 4, 15, NULL, 124, 1.3, 64, 241, 0.06, 2.6, 4, 4, 4, 0.11, 0.07, 0.03, 3.91, NULL),
-- TACO 380: fibra_g='NA', manganes='Tr', piridoxina='Tr', vitamina_c=''
(380, 'Carne, bovina, picanha, com gordura, crua', 65.6, 213, 891, 18.8, 14.7, 60, 0.0, NULL, 0.9, 2, 14, NULL, 165, 1.7, 38, 232, 0.06, 3.8, 3, 3, 3, 0.13, 0.16, NULL, 4.77, NULL),
-- TACO 381: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', vitamina_c=''
(381, 'Carne, bovina, picanha, com gordura, grelhada', 53.4, 289, 1208, 26.4, 19.5, 92, 0.0, NULL, 1.1, 4, 24, NULL, 246, 3.2, 60, 355, 0.14, 5.5, NULL, NULL, NULL, 0.03, 0.06, 0.13, 1.60, NULL),
-- TACO 382: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(382, 'Carne, bovina, picanha, sem gordura, crua', 72.4, 134, 559, 21.3, 4.7, 75, 0.0, NULL, 1.0, 3, 20, NULL, 183, 2.1, 61, 322, 0.08, 4.2, NULL, NULL, NULL, NULL, 0.05, NULL, 1.89, NULL),
-- TACO 383: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', vitamina_c=''
(383, 'Carne, bovina, picanha, sem gordura, grelhada', 54.6, 238, 998, 31.9, 11.3, 100, 0.0, NULL, 1.2, 4, 25, 0.02, 282, 3.6, 61, 377, 0.17, 6.7, NULL, NULL, NULL, NULL, 0.08, 0.03, 1.82, NULL),
-- TACO 384: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(384, 'Carne, bovina, seca, cozida', 47.2, 313, 1309, 26.9, 21.9, 100, 0.0, NULL, 4.7, 13, 12, 0.02, 82, 1.9, 1943, 86, 0.03, 7.7, NULL, NULL, NULL, NULL, 0.06, NULL, 2.32, NULL),
-- TACO 385: fibra_g='NA', cobre='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', piridoxina='Tr', vitamina_c=''
(385, 'Carne, bovina, seca, crua', 39.2, 313, 1309, 19.7, 25.4, 92, 0.0, NULL, 15.3, 14, 12, 0.01, 100, 1.3, 4440, 190, NULL, 3.7, NULL, NULL, NULL, NULL, 0.07, NULL, 2.83, NULL),
-- TACO 386: retinol='Tr', re='', rae='', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(386, 'Coxinha de frango, frita', 42.2, 283, 1184, 9.6, 11.8, 15, 34.5, 5.0, 1.8, 18, 17, 0.28, 93, 1.3, 532, 166, 0.09, 0.5, NULL, NULL, NULL, 0.09, NULL, NULL, 2.60, NULL),
-- TACO 387: fibra_g='', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(387, 'Croquete, de carne, cru', 56.0, 246, 1028, 12.0, 15.6, 30, 13.9, NULL, 2.5, 15, 24, 0.34, 144, 2.5, 711, 221, 0.10, 2.7, NULL, NULL, NULL, 0.11, 0.04, NULL, 1.95, NULL),
-- TACO 388: fibra_g='', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(388, 'Croquete, de carne, frito', 39.2, 347, 1451, 16.9, 22.7, 38, 18.1, NULL, 3.1, 18, 30, 0.39, 176, 2.3, 916, 313, 0.09, 3.3, NULL, NULL, NULL, 0.14, 0.04, NULL, 4.77, NULL),
-- TACO 389: retinol='Tr', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(389, 'Empada de frango, pré-cozida, assada', 28.2, 358, 1499, 6.9, 15.6, 23, 47.5, 2.2, 1.8, 16, 18, 0.32, 78, 1.2, 525, 138, 0.07, 0.6, NULL, NULL, NULL, 0.12, NULL, NULL, NULL, NULL),
-- TACO 390: retinol='Tr', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c=''
(390, 'Empada, de frango, pré-cozida', 32.0, 377, 1579, 7.3, 22.9, 23, 35.5, 2.2, 2.2, 14, 17, 0.25, 78, 0.7, 771, 156, 0.09, 0.5, NULL, NULL, NULL, 0.11, NULL, 0.03, NULL, NULL),
-- TACO 391: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(391, 'Frango, asa, com pele, crua', 67.5, 213, 892, 18.1, 15.1, 113, 0.0, NULL, 0.7, 11, 23, 0.01, 155, 0.6, 96, 211, 0.02, 1.2, 10, 10, 10, 0.11, 0.04, NULL, 2.58, NULL),
-- TACO 392: fibra_g='NA', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(392, 'Frango, caipira, inteiro, com pele, cozido', 59.7, 243, 1016, 23.9, 15.6, 110, 0.0, NULL, 0.8, 17, 18, 0.01, 162, 1.7, 56, 210, 0.08, 1.7, 16, 16, 16, 0.03, NULL, NULL, 6.33, NULL),
-- TACO 393: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(393, 'Frango, caipira, inteiro, sem pele, cozido', 61.4, 196, 819, 29.6, 7.7, 106, 0.0, NULL, 1.1, 66, 23, 0.02, 210, 2.1, 53, 224, 0.15, 2.7, 6, 6, 6, 0.03, 0.03, NULL, 9.20, NULL),
-- TACO 394: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(394, 'Frango, coração, cru', 69.1, 222, 927, 12.6, 18.6, 159, 0.0, NULL, 0.8, 6, 20, 0.05, 193, 4.1, 95, 220, 0.20, 2.0, 9, 9, 9, 0.23, 0.35, NULL, 3.39, NULL),
-- TACO 395: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(395, 'Frango, coração, grelhado', 63.5, 207, 867, 22.4, 12.1, 280, 0.6, NULL, 1.3, 8, 20, 0.06, 276, 6.5, 128, 243, 0.30, 3.4, NULL, NULL, NULL, 0.20, 0.19, NULL, 9.70, NULL),
-- TACO 396: fibra_g='NA', manganes='Tr', piridoxina='Tr', vitamina_c=''
(396, 'Frango, coxa, com pele, assada', 59.8, 215, 900, 28.5, 10.4, 145, 0.1, NULL, 1.3, 8, 14, NULL, 251, 1.2, 95, 318, 0.05, 2.6, 6, 6, 6, 0.05, 0.05, NULL, 10.40, NULL),
-- TACO 397: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(397, 'Frango, coxa, com pele, crua', 72.9, 161, 676, 17.1, 9.8, 97, 0.0, NULL, 0.8, 8, 26, 0.02, 185, 0.7, 95, 275, 0.03, 2.0, 10, 10, 10, 0.16, 0.05, NULL, 2.04, NULL),
-- TACO 398: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(398, 'Frango, coxa, sem pele, cozida', 66.7, 167, 701, 26.9, 5.8, 133, 0.0, NULL, 0.9, 12, 11, NULL, 187, 0.8, 64, 191, 0.03, 2.8, NULL, NULL, NULL, 0.07, NULL, NULL, 8.20, NULL),
-- TACO 399: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(399, 'Frango, coxa, sem pele, crua', 76.4, 120, 502, 17.8, 4.9, 91, 0.0, NULL, 0.9, 8, 27, 0.02, 196, 0.8, 98, 291, 0.03, 2.2, 12, 12, 12, 0.17, 0.05, NULL, 3.53, NULL),
-- TACO 400: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(400, 'Frango, fígado, cru', 77.8, 106, 446, 17.6, 3.5, 341, 0.0, NULL, 1.2, 6, 28, 0.35, 344, 9.5, 82, 281, 0.26, 3.7, 3863, 3863, 3863, 0.62, 0.56, NULL, 6.36, NULL);
COMMIT;


-- BLOCO 09: alimentos 401 a 450
BEGIN;
INSERT INTO alimento (id_alimento, descricao, umidade_g, energia_kcal, energia_kj, proteina_g, lipidios_g, colesterol, carboidratos_g, fibra_g, cinzas, calcio, magnesio, manganes, fosforo, ferro, sodio, potassio, cobre, zinco, retinol, re, rae, tiamina, riboflavina, piridoxina, niacina, vitamina_c) VALUES
-- TACO 401: vitamina_c=''
(401, 'Frango, filé, à milanesa', 54.9, 221, 924, 28.5, 7.8, 84, 7.5, 1.1, 1.3, 9, 35, 0.06, 249, 1.1, 122, 408, 0.05, 0.8, 7, 7, 7, 0.05, 0.04, 0.52, 11.07, NULL),
-- TACO 402: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(402, 'Frango, inteiro, com pele, cru', 66.5, 226, 947, 16.4, 17.3, 85, 0.0, NULL, 0.7, 6, 24, 0.01, 174, 0.6, 63, 217, 0.04, 1.1, 7, 7, 7, 0.08, 0.03, NULL, 3.28, NULL),
-- TACO 403: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(403, 'Frango, inteiro, sem pele, assado', 63.2, 187, 784, 28.0, 7.5, 111, 0.0, NULL, 1.2, 9, 14, NULL, 233, 0.6, 70, 283, 0.03, 1.6, NULL, NULL, NULL, 0.09, NULL, NULL, 11.20, NULL),
-- TACO 404: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(404, 'Frango, inteiro, sem pele, cozido', 67.5, 170, 713, 25.0, 7.1, 99, 0.0, NULL, 0.9, 8, 12, NULL, 194, 0.5, 51, 217, 0.04, 1.2, NULL, NULL, NULL, 0.10, NULL, NULL, 12.83, NULL),
-- TACO 405: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(405, 'Frango, inteiro, sem pele, cru', 74.9, 129, 540, 20.6, 4.6, 78, 0.0, NULL, 0.9, 7, 27, 0.01, 190, 0.5, 73, 238, 0.03, 1.2, 4, 4, 4, 0.12, 0.03, NULL, 3.28, NULL),
-- TACO 406: fibra_g='NA', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(406, 'Frango, peito, com pele, assado', 58.5, 212, 886, 33.4, 7.6, 109, 0.0, NULL, 1.5, 8, 18, 0.01, 297, 0.5, 56, 380, 0.01, 1.0, 6, 6, 6, 0.12, NULL, NULL, 15.80, NULL),
-- TACO 407: fibra_g='NA', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(407, 'Frango, peito, com pele, cru', 71.9, 149, 625, 20.8, 6.7, 80, 0.0, NULL, 0.9, 8, 28, 0.01, 213, 0.4, 62, 252, 0.05, 0.6, 4, 4, 4, 0.09, NULL, NULL, 2.58, NULL),
-- TACO 408: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(408, 'Frango, peito, sem pele, cozido', 65.6, 163, 681, 31.5, 3.2, 89, 0.0, NULL, 1.0, 6, 14, NULL, 224, 0.3, 36, 231, 0.02, 0.9, NULL, NULL, NULL, 0.10, NULL, NULL, 7.60, NULL),
-- TACO 409: fibra_g='NA', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(409, 'Frango, peito, sem pele, cru', 74.8, 119, 499, 21.5, 3.0, 59, 0.0, NULL, 1.0, 7, 31, 0.01, 222, 0.4, 56, 267, 0.03, 0.7, 2, 2, 2, 0.10, NULL, NULL, 5.86, NULL),
-- TACO 410: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(410, 'Frango, peito, sem pele, grelhado', 63.8, 159, 666, 32.0, 2.5, 89, 0.0, NULL, 1.4, 5, 18, NULL, 295, 0.3, 50, 387, 0.02, 0.8, NULL, NULL, NULL, 0.11, NULL, NULL, 24.83, NULL),
-- TACO 411: fibra_g='NA', manganes='Tr', piridoxina='Tr', vitamina_c=''
(411, 'Frango, sobrecoxa, com pele, assada', 55.0, 260, 1086, 28.7, 15.2, 158, 0.0, NULL, 1.3, 11, 15, NULL, 252, 1.2, 96, 323, 0.06, 2.2, 8, 8, 8, 0.10, 0.05, NULL, 11.20, NULL),
-- TACO 412: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(412, 'Frango, sobrecoxa, com pele, crua', 63.6, 255, 1065, 15.5, 20.9, 88, 0.0, NULL, 0.8, 7, 22, 0.01, 154, 0.7, 68, 190, 0.05, 1.3, 7, 7, 7, 0.09, 0.06, NULL, 3.40, NULL),
-- TACO 413: fibra_g='NA', manganes='Tr', piridoxina='Tr', vitamina_c=''
(413, 'Frango, sobrecoxa, sem pele, assada', 55.6, 233, 974, 29.2, 12.0, 145, 0.0, NULL, 1.5, 12, 17, NULL, 281, 1.2, 106, 382, 0.07, 2.2, 11, 11, 11, 0.10, 0.05, NULL, 10.20, NULL),
-- TACO 414: fibra_g='NA', piridoxina='Tr', vitamina_c=''
(414, 'Frango, sobrecoxa, sem pele, crua', 72.7, 162, 677, 17.6, 9.6, 84, 0.0, NULL, 0.9, 6, 26, 0.02, 187, 0.9, 80, 241, 0.06, 1.7, 4, 4, 4, 0.12, 0.06, NULL, 4.06, NULL),
-- TACO 415: fibra_g='*', retinol='Tr', re='', rae='', vitamina_c=''
(415, 'Hambúrguer, bovino, cru', 63.6, 215, 899, 13.2, 16.2, 70, 4.2, NULL, 2.9, 34, 25, 0.36, 141, 1.9, 869, 383, 0.16, 1.7, NULL, NULL, NULL, 0.06, 0.08, 0.04, 3.53, NULL),
-- TACO 416: fibra_g='*', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(416, 'Hambúrguer, bovino, frito', 52.5, 258, 1081, 20.0, 17.0, 49, 6.3, NULL, 4.2, 62, 60, 0.52, 324, 3.0, 1252, 660, 0.17, 3.2, NULL, NULL, NULL, 0.13, 0.06, NULL, 2.73, NULL),
-- TACO 417: fibra_g='*', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(417, 'Hambúrguer, bovino, grelhado', 59.2, 210, 878, 13.2, 12.4, 59, 11.3, NULL, 3.9, 56, 48, 0.40, 263, 2.6, 1090, 538, 0.18, 3.0, NULL, NULL, NULL, 0.18, 0.06, NULL, 5.77, NULL),
-- TACO 418: fibra_g='NA', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(418, 'Lingüiça, frango, crua', 64.8, 218, 913, 14.2, 17.4, 64, 0.0, NULL, 3.3, 11, 19, 0.05, 182, 0.5, 1126, 280, 0.05, 0.7, NULL, NULL, NULL, 0.11, 0.05, NULL, 4.60, NULL),
-- TACO 419: fibra_g='NA', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(419, 'Lingüiça, frango, frita', 59.6, 245, 1027, 18.3, 18.5, 76, 0.0, NULL, 3.8, 15, 29, 0.10, 262, 0.8, 1374, 364, 0.04, 1.2, NULL, NULL, NULL, 0.11, 0.05, NULL, 5.67, NULL),
-- TACO 420: fibra_g='NA', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(420, 'Lingüiça, frango, grelhada', 58.6, 244, 1019, 18.2, 18.4, 80, 0.0, NULL, 3.8, 14, 21, 0.10, 228, 0.7, 1351, 356, 0.09, 1.0, NULL, NULL, NULL, 0.12, 0.04, NULL, 5.97, NULL),
-- TACO 421: fibra_g='NA', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(421, 'Lingüiça, porco, crua', 62.5, 227, 951, 16.1, 17.6, 53, 0.0, NULL, 3.2, 6, 14, 0.01, 157, 0.4, 1176, 316, 0.04, 1.4, NULL, NULL, NULL, 0.49, 0.05, NULL, 2.60, NULL),
-- TACO 422: fibra_g='NA', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(422, 'Lingüiça, porco, frita', 54.6, 280, 1170, 20.5, 21.3, 75, 0.0, NULL, 3.9, 8, 18, 0.01, 211, 0.9, 1432, 409, 0.06, 3.1, NULL, NULL, NULL, 0.41, 0.07, NULL, 5.83, NULL),
-- TACO 423: fibra_g='NA', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(423, 'Lingüiça, porco, grelhada', 50.5, 296, 1241, 23.2, 21.9, 82, 0.0, NULL, 4.0, 8, 19, 0.01, 210, 1.0, 1456, 427, 0.07, 3.5, NULL, NULL, NULL, 0.40, 0.07, NULL, 6.60, NULL),
-- TACO 424: fibra_g='NA', re='', rae='', piridoxina='Tr', vitamina_c=''
(424, 'Mortadela', 56.4, 269, 1125, 12.0, 21.6, 83, 5.8, NULL, 4.1, 67, 19, 0.11, 216, 1.5, 1212, 247, 0.08, 1.0, 25, NULL, NULL, 0.14, 0.06, NULL, 3.00, NULL),
-- TACO 425: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(425, 'Peru, congelado, assado', 65.3, 163, 682, 26.2, 5.7, 91, 0.0, NULL, 2.2, 14, 12, 0.02, 197, 0.6, 628, 175, 0.03, 1.2, NULL, NULL, NULL, 0.06, NULL, NULL, 6.23, NULL),
-- TACO 426: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(426, 'Peru, congelado, cru', 78.2, 94, 392, 18.1, 1.8, 68, 0.0, NULL, 2.5, 10, 19, NULL, 217, 0.9, 711, 281, 0.36, 1.4, NULL, NULL, NULL, 0.06, NULL, NULL, 4.23, NULL),
-- TACO 427: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(427, 'Porco, bisteca, crua', 67.7, 164, 687, 21.5, 8.0, 56, 0.0, NULL, 1.0, 6, 24, NULL, 195, 0.5, 54, 335, 0.07, 1.4, NULL, NULL, NULL, 0.90, NULL, NULL, 2.65, NULL),
-- TACO 428: fibra_g='NA', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(428, 'Porco, bisteca, frita', 47.3, 311, 1302, 33.7, 18.5, 126, 0.0, NULL, 1.6, 69, 29, 0.01, 290, 0.8, 63, 404, 0.07, 2.2, 10, 10, 10, 0.34, NULL, NULL, 3.25, NULL),
-- TACO 429: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', vitamina_c=''
(429, 'Porco, bisteca, grelhada', 51.8, 280, 1172, 28.9, 17.4, 82, 0.0, NULL, 1.2, 34, 25, NULL, 229, 0.9, 51, 366, 0.06, 2.3, NULL, NULL, NULL, 0.77, 0.14, 0.03, 1.92, NULL),
-- TACO 430: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(430, 'Porco, costela, assada', 36.9, 402, 1683, 30.2, 30.3, 113, 0.0, NULL, 1.4, 17, 14, NULL, 201, 1.0, 63, 246, 0.07, 3.1, NULL, NULL, NULL, 0.71, 0.05, NULL, 10.63, NULL),
-- TACO 431: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(431, 'Porco, costela, crua', 61.2, 256, 1069, 18.0, 19.8, 69, 0.0, NULL, 0.9, 15, 18, NULL, 159, 0.9, 88, 248, 0.05, 2.3, NULL, NULL, NULL, 0.62, NULL, NULL, 8.27, NULL),
-- TACO 432: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', vitamina_c=''
(432, 'Porco, lombo, assado', 56.6, 210, 880, 35.7, 6.4, 103, 0.0, NULL, 1.4, 20, 18, NULL, 238, 0.5, 39, 311, 0.03, 1.8, NULL, NULL, NULL, 0.75, 0.07, 0.11, 12.43, NULL),
-- TACO 433: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(433, 'Porco, lombo, cru', 67.7, 176, 735, 22.6, 8.8, 55, 0.0, NULL, 1.0, 4, 24, NULL, 195, 0.5, 53, 334, 0.01, 0.9, NULL, NULL, NULL, 0.95, NULL, NULL, 13.83, NULL),
-- TACO 434: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(434, 'Porco, orelha, salgada, crua', 59.7, 258, 1082, 18.5, 19.9, 83, 0.0, NULL, 2.0, 5, 2, 0.01, 31, 1.4, 616, 228, 0.23, 0.6, NULL, NULL, NULL, 0.07, 0.03, NULL, NULL, NULL),
-- TACO 435: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(435, 'Porco, pernil, assado', 49.3, 262, 1097, 32.1, 13.9, 110, 0.0, NULL, 1.4, 18, 27, 0.01, 247, 1.3, 62, 395, 0.09, 3.3, NULL, NULL, NULL, 0.77, 0.09, NULL, 6.57, NULL),
-- TACO 436: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(436, 'Porco, pernil, cru', 67.1, 186, 778, 20.1, 11.1, 59, 0.0, NULL, 1.0, 13, 23, NULL, 192, 0.9, 102, 256, 0.16, 1.7, NULL, NULL, NULL, 1.06, 0.06, NULL, 5.67, NULL),
-- TACO 437: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', piridoxina='Tr', vitamina_c=''
(437, 'Porco, rabo, salgado, cru', 43.8, 377, 1579, 15.6, 34.5, 89, 0.0, NULL, 3.5, 22, 4, 0.01, 42, 0.6, 1158, 24, 0.05, 1.4, NULL, NULL, NULL, 0.20, 0.06, NULL, 1.43, NULL),
-- TACO 438: fibra_g='NA', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(438, 'Presunto, com capa de gordura', 73.9, 128, 535, 14.4, 6.8, 40, 1.4, NULL, 3.5, 12, 17, 0.04, 274, 0.7, 1021, 295, 0.04, 1.3, NULL, NULL, NULL, 0.62, 0.03, NULL, 3.78, NULL),
-- TACO 439: fibra_g='NA', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(439, 'Presunto, sem capa de gordura', 77.2, 94, 392, 14.3, 2.7, 36, 2.1, NULL, 3.7, 23, 18, 0.04, 244, 0.8, 1039, 307, 0.04, 1.5, NULL, NULL, NULL, 0.50, 0.03, NULL, 4.00, NULL),
-- TACO 440: retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(440, 'Quibe, assado', 69.0, 136, 570, 14.6, 2.7, 34, 12.9, 1.9, 0.9, 16, 36, 0.76, 174, 2.2, 40, 288, 0.51, 4.1, NULL, NULL, NULL, 0.04, 0.04, NULL, 1.81, NULL),
-- TACO 441: retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(441, 'Quibe, cru', 74.5, 109, 458, 12.4, 1.7, 27, 10.8, 1.6, 0.7, 12, 26, 0.39, 126, 1.7, 39, 242, 0.13, 2.8, NULL, NULL, NULL, 0.09, 0.03, NULL, 1.20, NULL),
-- TACO 442: fibra_g='', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(442, 'Quibe, frito', 54.0, 254, 1062, 14.9, 15.8, 38, 12.3, NULL, 3.0, 22, 39, 0.72, 166, 2.0, 836, 322, 0.16, 2.8, NULL, NULL, NULL, 0.12, 0.10, NULL, 1.50, NULL),
-- TACO 443: fibra_g='NA', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(443, 'Salame', 34.7, 398, 1665, 25.8, 30.6, 85, 2.9, NULL, 5.9, 87, 30, 0.03, 354, 1.3, 1574, 548, 0.05, 3.2, NULL, NULL, NULL, 0.88, 0.23, NULL, 12.49, NULL),
-- TACO 444: fibra_g='NA', manganes='Tr', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(444, 'Toucinho, cru', 27.6, 593, 2479, 11.5, 60.3, 73, 0.0, NULL, 0.3, 2, 4, NULL, 35, 0.4, 50, 58, 0.11, 0.2, NULL, NULL, NULL, NULL, NULL, NULL, 5.10, NULL),
-- TACO 445: fibra_g='NA', retinol='Tr', re='Tr', rae='Tr', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(445, 'Toucinho, frito', 6.3, 697, 2914, 27.3, 64.3, 89, 0.0, NULL, 0.7, 9, 9, 0.01, 95, 0.9, 125, 171, 0.10, 0.8, NULL, NULL, NULL, NULL, NULL, NULL, 5.03, NULL),
-- TACO 446: manganes='Tr', ferro='Tr', retinol='Tr', re='', rae='', piridoxina='Tr'
(446, 'Bebida láctea, pêssego', 87.7, 55, 231, 2.1, 1.9, 5, 7.6, 0.3, 0.7, 89, 9, NULL, 63, NULL, 46, 62, 0.02, 0.2, NULL, NULL, NULL, 0.03, 0.14, NULL, 0.33, 2.1),
-- TACO 447: fibra_g='NA', re='', rae='', tiamina='Tr', piridoxina='Tr', vitamina_c='Tr'
(447, 'Creme de Leite', 70.9, 221, 927, 1.5, 22.5, 66, 4.5, NULL, 0.6, 83, 8, 0.01, 118, 0.3, 52, 119, 0.02, 0.3, 128, NULL, NULL, NULL, 0.10, NULL, 0.00, NULL),
-- TACO 448: fibra_g='NA', manganes='Tr', ferro='Tr', re='', rae='', piridoxina='Tr', niacina='Tr'
(448, 'Iogurte, natural', 90.0, 51, 215, 4.1, 3.0, 14, 1.9, NULL, 0.9, 143, 11, NULL, 119, NULL, 52, 71, 0.02, 0.4, 23, NULL, NULL, 0.04, 0.22, NULL, NULL, 0.9),
-- TACO 449: fibra_g='NA', manganes='Tr', ferro='Tr', cobre='Tr', retinol='*', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr'
(449, 'Iogurte, natural, desnatado', 89.2, 41, 174, 3.8, 0.3, 3, 5.8, NULL, 0.9, 157, 12, NULL, 110, NULL, 60, 182, NULL, 0.5, NULL, NULL, NULL, NULL, 0.22, NULL, NULL, 0.3),
-- TACO 450: umidade_g='*', energia_kcal='*', energia_kj='*', proteina_g='*', lipidios_g='*', carboidratos_g='*', fibra_g='*', cinzas='*', calcio='*', magnesio='*', manganes='*', fosforo='*', ferro='*', sodio='*', potassio='*', cobre='*', zinco='*', retinol='*', re='', rae='', tiamina='*', riboflavina='*', piridoxina='*', niacina='*', vitamina_c=''
(450, 'Iogurte, sabor abacaxi', NULL, NULL, NULL, NULL, NULL, 6, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL);
COMMIT;


-- BLOCO 10: alimentos 451 a 500
BEGIN;
INSERT INTO alimento (id_alimento, descricao, umidade_g, energia_kcal, energia_kj, proteina_g, lipidios_g, colesterol, carboidratos_g, fibra_g, cinzas, calcio, magnesio, manganes, fosforo, ferro, sodio, potassio, cobre, zinco, retinol, re, rae, tiamina, riboflavina, piridoxina, niacina, vitamina_c) VALUES
-- TACO 451: manganes='Tr', ferro='Tr', re='', rae='', niacina='Tr', vitamina_c='Tr'
(451, 'Iogurte, sabor morango', 84.6, 70, 291, 2.7, 2.3, 7, 9.7, 0.2, 0.6, 101, 8, NULL, 73, NULL, 38, 52, 0.02, 0.3, 27, NULL, NULL, 0.03, 0.12, 0.02, NULL, NULL),
-- TACO 452: manganes='Tr', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(452, 'Iogurte, sabor pêssego', 85.1, 68, 284, 2.5, 2.3, 8, 9.4, 0.7, 0.6, 95, 8, NULL, 66, 0.1, 37, 52, 0.02, 0.3, 21, NULL, NULL, 0.02, 0.10, NULL, 0.38, NULL),
-- TACO 453: fibra_g='NA', manganes='Tr', re='', rae='', niacina='Tr'
(453, 'Leite, condensado', 27.0, 313, 1308, 7.7, 6.7, 28, 57.0, NULL, 1.6, 246, 22, NULL, 187, 0.1, 94, 329, 0.03, 0.9, 53, NULL, NULL, 0.06, 0.33, 0.57, NULL, 2.1),
-- TACO 454: fibra_g='NA', manganes='Tr', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(454, 'Leite, de cabra', 87.1, 66, 278, 3.1, 3.8, 14, 5.2, NULL, 0.9, 112, 10, NULL, 113, 0.1, 74, 140, 0.04, 0.4, 35, NULL, NULL, NULL, 0.14, NULL, NULL, NULL),
-- TACO 455: re='', rae=''
(455, 'Leite, de vaca, achocolatado', 80.9, 83, 347, 2.1, 2.2, 6, 14.2, 0.6, 0.7, 70, 13, 0.05, 71, 0.5, 72, 155, 0.04, 0.3, 39, NULL, NULL, 0.07, 0.29, 0.14, 1.23, 3.3),
-- TACO 456: fibra_g='NA', manganes='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(456, 'Leite, de vaca, desnatado, pó', 3.1, 362, 1513, 34.7, 0.9, 25, 53.0, NULL, 8.2, 1363, 109, NULL, 1673, 0.9, 432, 1556, 0.16, 3.8, 299, NULL, NULL, 0.32, 1.20, NULL, 0.81, NULL),
-- TACO 457: umidade_g='*', energia_kcal='*', energia_kj='*', proteina_g='*', lipidios_g='*', carboidratos_g='*', fibra_g='NA', manganes='Tr', ferro='Tr', retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(457, 'Leite, de vaca, desnatado, UHT', NULL, NULL, NULL, NULL, NULL, 4, NULL, NULL, 0.8, 134, 10, NULL, 85, NULL, 51, 140, 0.02, 0.4, NULL, NULL, NULL, 0.04, 0.26, NULL, 1.49, NULL),
-- TACO 458: umidade_g='*', energia_kcal='*', energia_kj='*', proteina_g='*', lipidios_g='*', carboidratos_g='*', fibra_g='NA', manganes='Tr', ferro='Tr', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(458, 'Leite, de vaca, integral', NULL, NULL, NULL, NULL, NULL, 10, NULL, NULL, 0.8, 123, 10, NULL, 82, NULL, 64, 133, 0.02, 0.4, 21, NULL, NULL, 0.04, 0.24, NULL, 1.52, NULL),
-- TACO 459: fibra_g='NA', manganes='Tr', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c='*'
(459, 'Leite, de vaca, integral, pó', 2.7, 497, 2078, 25.4, 26.9, 85, 39.2, NULL, 5.8, 890, 77, NULL, 1242, 0.5, 323, 1132, 0.11, 2.7, 361, NULL, NULL, 0.24, 1.03, NULL, NULL, NULL),
-- TACO 460: fibra_g='NA', ferro='Tr', retinol='Tr', re='', rae='', piridoxina='Tr', niacina='Tr'
(460, 'Leite, fermentado', 81.9, 70, 291, 1.9, 0.1, 2, 15.7, NULL, 0.5, 72, 6, 0.02, 63, NULL, 33, 94, 0.01, 0.3, NULL, NULL, NULL, 0.08, 0.11, NULL, NULL, 0.5),
-- TACO 461: fibra_g='NA', cobre='Tr', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(461, 'Queijo, minas, frescal', 56.1, 264, 1106, 17.4, 20.2, 62, 3.2, NULL, 3.0, 579, 7, 0.02, 123, 0.9, 31, 105, NULL, 0.3, 161, NULL, NULL, NULL, 0.25, NULL, NULL, NULL),
-- TACO 462: fibra_g='NA', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c=''
(462, 'Queijo, minas, meia cura', 47.1, 321, 1342, 21.2, 24.6, 76, 3.6, NULL, 3.5, 696, 27, 0.02, 403, 0.2, 501, 120, 0.07, 2.7, 111, NULL, NULL, 0.03, 0.32, NULL, NULL, NULL),
-- TACO 463: fibra_g='NA', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(463, 'Queijo, mozarela', 45.3, 330, 1380, 22.6, 25.2, 80, 3.0, NULL, 3.8, 875, 24, 0.03, 470, 0.3, 581, 62, 0.08, 3.5, 109, NULL, NULL, NULL, 0.20, NULL, NULL, NULL),
-- TACO 464: fibra_g='NA', re='', rae='', tiamina='Tr', niacina='Tr', vitamina_c='Tr'
(464, 'Queijo, parmesão', 21.2, 453, 1895, 35.6, 33.5, 106, 1.7, NULL, 8.0, 992, 33, 0.05, 745, 0.5, 1844, 96, 0.17, 4.4, 66, NULL, NULL, NULL, 0.44, 0.23, NULL, NULL),
-- TACO 465: fibra_g='NA', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(465, 'Queijo, pasteurizado', 54.4, 303, 1268, 9.4, 27.4, 82, 5.7, NULL, 3.1, 323, 16, 0.01, 578, 0.3, 780, 194, 0.05, 1.3, 57, NULL, NULL, NULL, 0.20, NULL, NULL, NULL),
-- TACO 466: fibra_g='NA', re='', rae='', vitamina_c='Tr'
(466, 'Queijo, petit suisse, morango', 72.2, 121, 507, 5.8, 2.8, 12, 18.5, NULL, 0.7, 731, 27, 0.02, 448, 0.1, 412, 121, 0.01, 2.7, 273, NULL, NULL, 0.22, 0.27, 0.21, 2.68, NULL),
-- TACO 467: fibra_g='NA', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(467, 'Queijo, prato', 42.4, 360, 1506, 22.7, 29.1, 91, 1.9, NULL, 3.9, 940, 28, 0.03, 461, 0.3, 580, 73, 0.10, 3.5, 123, NULL, NULL, NULL, 0.22, NULL, NULL, NULL),
-- TACO 468: fibra_g='NA', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(468, 'Queijo, requeijão, cremoso', 62.5, 257, 1074, 9.6, 23.4, 74, 2.4, NULL, 2.0, 259, 12, 0.02, 448, 0.1, 558, 93, 0.05, 1.3, 195, NULL, NULL, NULL, 0.19, NULL, NULL, NULL),
-- TACO 469: fibra_g='NA', manganes='Tr', cobre='Tr', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(469, 'Queijo, ricota', 73.6, 140, 585, 12.6, 8.1, 49, 3.8, NULL, 1.9, 253, 12, NULL, 162, 0.1, 283, 112, NULL, 0.5, 53, NULL, NULL, NULL, 0.15, NULL, NULL, NULL),
-- TACO 470: colesterol='NA', fibra_g='NA', magnesio='Tr', manganes='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(470, 'Bebida isotônica, sabores variados', 93.5, 26, 107, 0.0, 0.0, NULL, 6.4, NULL, 0.1, 1, NULL, NULL, 9, 0.7, 44, 13, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 471: colesterol='NA', fibra_g='NA', ferro='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(471, 'Café, infusão 10%', 97.4, 9, 38, 0.7, 0.1, NULL, 1.5, NULL, 0.4, 3, 10, 0.04, 9, NULL, 1, 156, 0.01, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 472: umidade_g='', proteina_g='', lipidios_g='', colesterol='NA', carboidratos_g='', fibra_g='NA', cinzas='', calcio='Tr', magnesio='Tr', manganes='Tr', fosforo='Tr', ferro='Tr', potassio='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(472, 'Cana, aguardente 1', NULL, 216, 902, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 3, NULL, 0.06, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 473: proteina_g='Tr', lipidios_g='Tr', colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(473, 'Cana, caldo de', 81.7, 65, 273, NULL, NULL, NULL, 18.2, 0.1, 0.1, 9, 12, 0.21, 5, 0.8, NULL, 18, 0.01, 0.1, NULL, NULL, NULL, NULL, NULL, 0.03, NULL, 2.8),
-- TACO 474: lipidios_g='Tr', colesterol='NA', fibra_g='NA', ferro='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', vitamina_c='Tr'
(474, 'Cerveja, pilsen 2', 92.4, 41, 170, 0.6, NULL, NULL, 3.3, NULL, 0.1, 5, 7, 0.01, 19, NULL, 4, 29, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 0.14, 2.92, NULL),
-- TACO 475: colesterol='NA', fibra_g='NA', ferro='Tr', zinco='Tr', retinol='NA', re='', rae='', piridoxina='', niacina='', vitamina_c=''
(475, 'Chá, erva-doce, infusão 5%', 99.6, 1, 6, 0.0, 0.0, NULL, 0.4, NULL, 0.0, 2, 1, 0.01, 1, NULL, 1, 10, 0.01, NULL, NULL, NULL, NULL, 1.23, 0.23, NULL, NULL, NULL),
-- TACO 476: colesterol='NA', fibra_g='NA', fosforo='Tr', ferro='Tr', sodio='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='', niacina='', vitamina_c=''
(476, 'Chá, mate, infusão 5%', 99.3, 3, 11, 0.0, 0.1, NULL, 0.6, NULL, 0.0, 1, 2, 0.27, NULL, NULL, NULL, 5, NULL, NULL, NULL, NULL, NULL, 0.89, NULL, NULL, NULL, NULL),
-- TACO 477: colesterol='NA', fibra_g='NA', ferro='Tr', sodio='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', piridoxina='', niacina='', vitamina_c=''
(477, 'Chá, preto, infusão 5%', 99.4, 2, 9, 0.0, 0.0, NULL, 0.6, NULL, 0.0, 0, 1, 0.09, 2, NULL, NULL, 13, NULL, NULL, NULL, NULL, NULL, 3.11, 0.48, NULL, NULL, NULL),
-- TACO 478: colesterol='NA', ferro='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(478, 'Coco, água de', 94.3, 22, 90, 0.0, 0.0, NULL, 5.3, 0.1, 0.5, 19, 5, 0.25, 4, NULL, 2, 162, NULL, NULL, NULL, NULL, NULL, 0.01, NULL, NULL, NULL, 2.4),
-- TACO 479: colesterol='NA', fibra_g='NA', magnesio='Tr', manganes='Tr', ferro='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(479, 'Refrigerante, tipo água tônica', 92.0, 31, 129, 0.0, 0.0, NULL, 8.0, NULL, 0.0, 1, NULL, NULL, 0, NULL, 8, 2, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 480: colesterol='NA', fibra_g='NA', magnesio='Tr', manganes='Tr', ferro='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(480, 'Refrigerante, tipo cola', 91.3, 34, 140, 0.0, 0.0, NULL, 8.7, NULL, 0.1, 1, NULL, NULL, 17, NULL, 7, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 481: colesterol='NA', fibra_g='NA', magnesio='Tr', manganes='Tr', fosforo='Tr', ferro='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(481, 'Refrigerante, tipo guaraná', 90.0, 39, 162, 0.0, 0.0, NULL, 10.0, NULL, 0.0, 1, NULL, NULL, NULL, NULL, 9, 1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 482: colesterol='NA', fibra_g='NA', manganes='Tr', ferro='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(482, 'Refrigerante, tipo laranja', 88.2, 46, 191, 0.0, 0.0, NULL, 11.8, NULL, 0.0, 2, 1, NULL, 1, NULL, 9, 16, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 483: colesterol='NA', fibra_g='NA', manganes='Tr', fosforo='Tr', ferro='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(483, 'Refrigerante, tipo limão', 89.7, 40, 166, 0.0, 0.0, NULL, 10.3, NULL, 0.0, 2, 1, NULL, NULL, NULL, 9, 4, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 484: fibra_g='NA', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(484, 'Omelete, de queijo', 60.5, 268, 1121, 15.6, 22.0, 384, 0.4, NULL, 1.5, 166, 14, 0.03, 314, 1.4, 216, 127, 0.03, 1.4, 59, NULL, NULL, 0.03, 0.24, NULL, NULL, NULL),
-- TACO 485: fibra_g='NA', manganes='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(485, 'Ovo, de codorna, inteiro, cru', 71.7, 177, 740, 13.7, 12.7, 568, 0.8, NULL, 1.2, 79, 11, NULL, 279, 3.3, 129, 79, 0.04, 2.1, 305, NULL, NULL, 0.11, 0.12, NULL, 0.97, NULL),
-- TACO 486: colesterol='NA', fibra_g='NA', manganes='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(486, 'Ovo, de galinha, clara, cozida/10minutos', 85.2, 59, 249, 13.4, 0.1, NULL, 0.0, NULL, 0.7, 6, 11, NULL, 15, 0.1, 181, 146, 0.03, NULL, NULL, NULL, NULL, NULL, 0.08, NULL, NULL, NULL),
-- TACO 487: fibra_g='NA', cobre='Tr', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c=''
(487, 'Ovo, de galinha, gema, cozida/10minutos', 50.0, 353, 1476, 15.9, 30.8, 1272, 1.6, NULL, 1.7, 114, 9, 0.06, 386, 2.9, 45, 87, NULL, 2.9, 148, NULL, NULL, 0.18, 0.22, NULL, NULL, NULL),
-- TACO 488: fibra_g='NA', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c=''
(488, 'Ovo, de galinha, inteiro, cozido/10minutos', 75.8, 146, 610, 13.3, 9.5, 397, 0.6, NULL, 0.8, 49, 11, 0.02, 184, 1.5, 146, 139, 0.04, 1.2, 32, NULL, NULL, 0.08, 0.30, NULL, NULL, NULL),
-- TACO 489: fibra_g='NA', manganes='Tr', re='', rae='', piridoxina='Tr', vitamina_c=''
(489, 'Ovo, de galinha, inteiro, cru', 75.6, 143, 599, 13.0, 8.9, 356, 1.6, NULL, 0.8, 42, 13, NULL, 164, 1.6, 168, 150, 0.06, 1.1, 79, NULL, NULL, 0.07, 0.58, NULL, 0.75, NULL),
-- TACO 490: fibra_g='NA', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(490, 'Ovo, de galinha, inteiro, frito', 63.5, 240, 1005, 15.6, 18.6, 516, 1.2, NULL, 1.1, 73, 16, 0.03, 422, 2.1, 166, 184, 0.04, 1.5, 94, NULL, NULL, 0.06, 0.32, NULL, NULL, NULL),
-- TACO 491: colesterol='Tr', re='', rae='', vitamina_c='Tr'
(491, 'Achocolatado, pó', 1.1, 401, 1678, 4.2, 2.2, NULL, 91.2, 3.9, 1.4, 44, 77, 0.55, 200, 5.4, 65, 496, 0.56, 1.0, 796, NULL, NULL, 1.38, 1.02, 1.52, 4.99, NULL),
-- TACO 492: lipidios_g='Tr', colesterol='NA', fibra_g='NA', cinzas='Tr', manganes='', fosforo='Tr', sodio='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(492, 'Açúcar, cristal', 0.1, 387, 1619, 0.3, NULL, NULL, 99.6, NULL, NULL, 8, 1, NULL, NULL, 0.2, NULL, 3, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 493: colesterol='NA', fibra_g='NA', retinol='NA', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(493, 'Açúcar, mascavo', 3.3, 369, 1542, 0.8, 0.1, NULL, 94.5, NULL, 1.4, 127, 80, 2.03, 38, 8.3, 25, 522, 0.17, 0.5, NULL, NULL, NULL, NULL, 0.03, NULL, NULL, NULL),
-- TACO 494: lipidios_g='Tr', colesterol='NA', fibra_g='NA', cinzas='Tr', manganes='', fosforo='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(494, 'Açúcar, refinado', 0.1, 387, 1617, 0.3, NULL, NULL, 99.5, NULL, NULL, 4, 1, NULL, NULL, 0.1, 12, 6, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 495: retinol='Tr', re='', rae='', vitamina_c='Tr'
(495, 'Chocolate, ao leite', 1.3, 540, 2258, 7.2, 30.3, 17, 59.6, 2.2, 1.7, 191, 57, 0.30, 212, 1.6, 77, 355, 0.31, 1.1, NULL, NULL, NULL, 0.05, 0.22, 0.59, 0.63, NULL),
-- TACO 496: re='', rae='', piridoxina='Tr'
(496, 'Chocolate, ao leite, com castanha do Pará', 1.2, 559, 2338, 7.4, 34.2, 16, 55.4, 2.5, 1.8, 171, 80, 0.36, 303, 1.5, 64, 431, 0.45, 1.3, 36, NULL, NULL, 0.04, 0.24, NULL, 1.37, 1.4),
-- TACO 497: re='', rae='', piridoxina='Tr'
(497, 'Chocolate, ao leite, dietético', 1.7, 557, 2330, 6.9, 33.8, 13, 56.3, 2.8, 1.3, 188, 67, 0.41, 276, 3.3, 85, 458, 0.43, 1.1, 7, NULL, NULL, 0.31, 0.25, NULL, 0.79, 2.0),
-- TACO 498: retinol='Tr', re='', rae='', piridoxina='Tr'
(498, 'Chocolate, meio amargo', 1.0, 475, 1987, 4.9, 29.9, 2, 62.4, 4.9, 1.8, 45, 107, 0.83, 220, 3.6, 9, 432, 0.77, 1.5, NULL, NULL, NULL, 0.20, 0.04, NULL, 1.06, 2.1),
-- TACO 499: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', vitamina_c='Tr'
(499, 'Cocada branca', 3.4, 449, 1878, 1.1, 13.6, NULL, 81.4, 3.6, 0.5, 7, 17, 0.36, 396, 1.2, 29, 183, 0.20, 0.4, NULL, NULL, NULL, NULL, NULL, 0.16, 0.47, NULL),
-- TACO 500: colesterol='NA', sodio='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(500, 'Doce, de abóbora, cremoso', 43.9, 199, 832, 0.9, 0.2, NULL, 54.6, 2.3, 0.4, 13, 6, 0.01, 14, 0.9, NULL, 137, NULL, NULL, NULL, NULL, NULL, 0.08, NULL, 0.04, NULL, 0.1);
COMMIT;


-- BLOCO 11: alimentos 501 a 550
BEGIN;
INSERT INTO alimento (id_alimento, descricao, umidade_g, energia_kcal, energia_kj, proteina_g, lipidios_g, colesterol, carboidratos_g, fibra_g, cinzas, calcio, magnesio, manganes, fosforo, ferro, sodio, potassio, cobre, zinco, retinol, re, rae, tiamina, riboflavina, piridoxina, niacina, vitamina_c) VALUES
-- TACO 501: fibra_g='NA', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(501, 'Doce, de leite, cremoso', 27.5, 306, 1282, 5.5, 6.0, 20, 59.5, NULL, 1.5, 195, 16, 0.01, 141, 0.1, 120, 259, 0.02, 0.5, 36, 36, 36, 0.05, 0.26, NULL, NULL, NULL),
-- TACO 502: colesterol='Tr', fibra_g='NA', manganes='Tr', fosforo='Tr', cobre='Tr', zinco='Tr', retinol='Tr', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(502, 'Geléia, mocotó, natural', 73.5, 106, 444, 2.1, 0.1, NULL, 24.2, NULL, 0.1, 4, 1, NULL, NULL, 0.1, 43, 2, NULL, NULL, NULL, NULL, NULL, 0.19, NULL, 0.22, NULL, NULL),
-- TACO 503: colesterol='NA', fibra_g='NA', manganes='Tr', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(503, 'Glicose de milho', 20.4, 292, 1222, 0.0, 0.0, NULL, 79.4, NULL, 0.2, 6, 2, NULL, 5, 0.1, 59, 5, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 504: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(504, 'Maria mole', 21.6, 301, 1260, 3.8, 0.2, NULL, 73.6, 0.7, 0.9, 13, 7, 0.06, 4, 0.4, 15, 24, 0.20, 0.1, NULL, NULL, NULL, 0.04, NULL, NULL, NULL, NULL),
-- TACO 505: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(505, 'Maria mole, coco queimado', 20.7, 307, 1283, 3.9, 0.1, NULL, 75.1, 0.6, 0.2, 19, 6, 0.09, 5, 0.5, 14, 36, 0.03, 0.1, NULL, NULL, NULL, 0.04, NULL, NULL, NULL, NULL),
-- TACO 506: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(506, 'Marmelada', 28.5, 257, 1076, 0.4, 0.1, NULL, 70.8, 4.1, 0.2, 11, 6, 0.06, 20, 0.7, 11, 83, 0.09, 0.1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 507: colesterol='NA', fibra_g='NA', cobre='Tr', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(507, 'Mel, de abelha', 15.8, 309, 1294, 0.0, 0.0, NULL, 84.0, NULL, 0.1, 10, 6, 0.38, 4, 0.3, 6, 99, NULL, 0.2, NULL, NULL, NULL, 0.11, NULL, NULL, NULL, 0.7),
-- TACO 508: colesterol='NA', fibra_g='NA', retinol='NA', re='', rae='', tiamina='Tr', niacina='Tr', vitamina_c='Tr'
(508, 'Melado', 22.1, 297, 1241, 0.0, 0.0, NULL, 76.6, NULL, 1.3, 102, 115, 2.62, 74, 5.4, 4, 395, 0.84, 0.3, NULL, NULL, NULL, NULL, 0.05, 0.20, NULL, NULL),
-- TACO 509: re='', rae='', tiamina='Tr', vitamina_c='Tr'
(509, 'Quindim', 23.9, 411, 1721, 4.7, 24.4, 271, 46.3, 3.2, 0.6, 37, 15, 0.25, 168, 1.4, 27, 111, 0.10, 1.1, 76, NULL, NULL, NULL, 0.04, 0.04, 1.14, NULL),
-- TACO 510: colesterol='NA', fibra_g='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(510, 'Rapadura', 7.1, 352, 1473, 1.0, 0.1, NULL, 90.8, NULL, 1.1, 30, 47, 1.66, 21, 4.4, 22, 459, 0.17, 0.6, NULL, NULL, NULL, NULL, NULL, 0.04, NULL, NULL),
-- TACO 511: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(511, 'Café, pó, torrado', 2.9, 419, 1752, 14.7, 11.9, NULL, 65.8, 51.2, 4.7, 107, 165, 2.58, 169, 8.1, 1, 1609, 1.30, 0.5, NULL, NULL, NULL, NULL, NULL, NULL, 11.89, NULL),
-- TACO 512: cobre='Tr', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(512, 'Capuccino, pó', 2.6, 417, 1746, 11.3, 8.6, 29, 73.6, 2.4, 3.8, 467, 71, 0.17, 358, 2.3, 382, 886, NULL, 1.1, 52, NULL, NULL, NULL, 1.41, NULL, NULL, NULL),
-- TACO 513: colesterol='NA', fibra_g='NA', calcio='', magnesio='', manganes='', fosforo='', ferro='', potassio='', cobre='', zinco='', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(513, 'Fermento em pó, químico', 7.1, 90, 375, 0.5, 0.1, NULL, 43.9, NULL, 48.5, NULL, NULL, NULL, NULL, NULL, 10052, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 514: colesterol='NA', retinol='NA', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(514, 'Fermento, biológico, levedura, tablete', 71.9, 90, 376, 17.0, 1.5, NULL, 7.7, 4.2, 1.9, 18, 38, 0.20, 419, 2.6, 40, 576, 0.29, 11.0, NULL, NULL, NULL, 0.30, 0.36, NULL, NULL, NULL),
-- TACO 515: lipidios_g='Tr', colesterol='NA', fibra_g='NA', cobre='Tr', zinco='Tr', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(515, 'Gelatina, sabores variados, pó', 1.2, 380, 1591, 8.9, NULL, NULL, 89.2, NULL, 0.6, 27, 2, 0.03, 2, 0.3, 235, 7, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 40.0),
-- TACO 516: energia_kcal='NA', energia_kj='NA', proteina_g='NA', lipidios_g='NA', colesterol='NA', carboidratos_g='NA', fibra_g='NA', calcio='', magnesio='', manganes='', fosforo='', ferro='', cobre='', zinco='', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(516, 'Sal, dietético', 0.6, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 99.4, NULL, NULL, NULL, NULL, NULL, 23432, 20468, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 517: energia_kcal='NA', energia_kj='NA', proteina_g='NA', lipidios_g='NA', colesterol='NA', carboidratos_g='NA', fibra_g='NA', cinzas='', calcio='', magnesio='', manganes='', fosforo='', ferro='', potassio='', cobre='', zinco='', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(517, 'Sal, grosso', 0.4, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 39943, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 518: colesterol='NA', fibra_g='NA', cobre='Tr', retinol='NA', re='', rae='', vitamina_c='Tr'
(518, 'Shoyu', 70.6, 61, 255, 3.3, 0.3, NULL, 11.6, NULL, 14.1, 15, 24, 0.07, 47, 0.5, 5024, 165, NULL, 0.2, NULL, NULL, NULL, 0.83, 0.06, 0.15, 2.10, NULL),
-- TACO 519: colesterol='NA', calcio='', magnesio='', manganes='', fosforo='', ferro='', potassio='', cobre='', zinco='', retinol='NA', re='', rae='', tiamina='', riboflavina='', piridoxina='', niacina='', vitamina_c=''
(519, 'Tempero a base de sal', 7.7, 21, 89, 2.7, 0.3, NULL, 2.1, 0.6, 87.3, NULL, NULL, NULL, NULL, NULL, 32560, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 520: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(520, 'Azeitona, preta, conserva', 68.5, 194, 812, 1.2, 20.3, NULL, 5.5, 4.6, 4.5, 59, 5, 0.06, 16, 5.5, 1567, 79, 0.25, 0.3, NULL, NULL, NULL, NULL, NULL, 0.04, NULL, NULL),
-- TACO 521: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(521, 'Azeitona, verde, conserva', 76.3, 137, 573, 0.9, 14.2, NULL, 4.1, 3.8, 4.5, 46, 4, 0.03, 5, 0.2, 1347, 20, 0.14, 0.1, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 522: colesterol='Tr', fibra_g='NA', manganes='Tr', ferro='Tr', retinol='Tr', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(522, 'Chantilly, spray, com gordura vegetal', 55.1, 315, 1318, 0.5, 27.3, NULL, 16.9, NULL, 0.2, 2, 1, NULL, 16, NULL, 110, 5, 0.01, 0.1, NULL, NULL, NULL, 0.07, NULL, NULL, NULL, NULL),
-- TACO 523: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(523, 'Leite, de coco', 78.0, 166, 695, 1.0, 18.4, NULL, 2.2, 0.7, 0.4, 6, 17, 0.24, 26, 0.5, 44, 144, 0.16, 0.3, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 524: fibra_g='NA', manganes='Tr', cobre='Tr', re='', rae='', tiamina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(524, 'Maionese, tradicional com ovos', 58.4, 302, 1264, 0.6, 30.5, 42, 7.9, NULL, 2.6, 3, 1, NULL, 14, 0.1, 787, 16, NULL, 0.1, 8, NULL, NULL, NULL, 0.05, NULL, NULL, NULL),
-- TACO 525: retinol='Tr', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c=''
(525, 'Acarajé', 50.5, 289, 1210, 8.3, 19.9, 25, 19.1, 9.4, 2.1, 124, 51, 0.59, 142, 1.9, 305, 354, 0.23, 1.2, NULL, NULL, NULL, 0.06, NULL, NULL, NULL, NULL),
-- TACO 526: retinol='Tr', re='', rae='', riboflavina='Tr', vitamina_c=''
(526, 'Arroz carreteiro', 68.0, 154, 643, 10.8, 7.1, 36, 11.6, 1.5, 2.4, 13, 9, 0.18, 48, 1.0, 1622, 87, 0.08, 2.7, NULL, NULL, NULL, 0.03, NULL, 0.07, 1.60, NULL),
-- TACO 527: retinol='Tr', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(527, 'Baião de dois, arroz e feijão-de-corda', 69.1, 136, 568, 6.2, 3.2, 4, 20.4, 5.1, 1.1, 33, 19, 0.27, 72, 0.6, 93, 157, 0.08, 0.6, NULL, NULL, NULL, 0.04, NULL, 0.04, NULL, NULL),
-- TACO 528: retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(528, 'Barreado', 71.2, 165, 690, 18.3, 9.5, 60, 0.2, 0.1, 0.8, 15, 21, 0.05, 169, 2.4, 48, 295, 0.17, 4.8, NULL, NULL, NULL, 0.03, 0.04, NULL, 2.09, NULL),
-- TACO 529: fibra_g='NA', re='', rae='', piridoxina='Tr', vitamina_c=''
(529, 'Bife à cavalo, com contra filé', 54.2, 291, 1219, 23.7, 21.1, 257, 0.0, NULL, 1.1, 26, 19, 0.02, 216, 2.1, 83, 272, 0.06, 3.2, 37, NULL, NULL, 0.05, 0.10, NULL, 2.92, NULL),
-- TACO 530: retinol='Tr', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(530, 'Bolinho de arroz', 41.5, 274, 1144, 8.0, 8.3, 70, 41.7, 2.7, 0.5, 24, 13, 0.42, 87, 2.1, 59, 96, 0.13, 0.9, NULL, NULL, NULL, 0.08, 0.05, NULL, NULL, NULL),
-- TACO 531: retinol='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr'
(531, 'Camarão à baiana', 82.0, 101, 422, 7.9, 6.0, 117, 3.2, 0.4, 0.9, 43, 15, 0.11, 244, 1.4, 85, 139, 0.07, 0.5, NULL, NULL, NULL, NULL, NULL, NULL, 0.31, 4.1),
-- TACO 532: retinol='Tr', re='', rae='', riboflavina='Tr', piridoxina='Tr'
(532, 'Charuto, de repolho', 81.5, 78, 327, 6.8, 1.1, 21, 10.1, 1.5, 0.4, 23, 13, 0.22, 68, 0.9, 12, 184, 1.45, 1.8, NULL, NULL, NULL, 0.03, NULL, NULL, 0.32, 4.8),
-- TACO 533: colesterol='NA', cobre='Tr', retinol='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(533, 'Cuscuz, de milho, cozido com sal', 71.1, 113, 475, 2.2, 0.7, NULL, 25.3, 2.1, 0.7, 2, 3, 0.02, 23, 0.2, 248, 11, NULL, 0.2, NULL, NULL, NULL, NULL, NULL, 0.06, NULL, NULL),
-- TACO 534: retinol='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(534, 'Cuscuz, paulista', 68.9, 142, 595, 2.6, 4.6, 15, 22.5, 2.4, 1.3, 14, 5, 0.06, 26, 0.3, 236, 53, 0.05, 0.2, NULL, NULL, NULL, NULL, NULL, NULL, 0.93, NULL),
-- TACO 535: retinol='Tr', riboflavina='Tr'
(535, 'Cuxá, molho', 81.0, 80, 335, 5.6, 3.6, 58, 5.7, 3.0, 4.0, 105, 34, 0.23, 111, 0.9, 1344, 124, 0.17, 0.6, NULL, 33, 16, 0.04, NULL, 0.03, 1.10, 10.3),
-- TACO 536: fibra_g='NA', retinol='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c=''
(536, 'Dobradinha', 75.3, 125, 521, 19.8, 4.4, 144, 0.0, NULL, 0.3, 11, 8, 0.11, 57, 1.0, 29, 58, 0.06, 2.7, NULL, NULL, NULL, NULL, NULL, NULL, 4.27, NULL),
-- TACO 537: fibra_g='', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(537, 'Estrogonofe de carne', 70.1, 173, 724, 15.0, 10.8, 66, 3.0, NULL, 1.1, 28, 22, 0.03, 186, 2.7, 123, 322, 0.14, 2.0, 28, NULL, NULL, 0.06, 0.05, NULL, 3.25, NULL),
-- TACO 538: fibra_g='', re='', rae='', vitamina_c='Tr'
(538, 'Estrogonofe de frango', 70.9, 157, 656, 17.6, 8.0, 80, 2.6, NULL, 1.0, 26, 25, 0.03, 195, 1.5, 99, 307, 0.12, 0.6, 28, NULL, NULL, 0.07, 0.04, 0.03, 3.37, NULL),
-- TACO 539: re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(539, 'Feijão tropeiro mineiro', 61.7, 152, 634, 10.2, 6.8, 68, 19.6, 3.6, 1.8, 41, 36, 0.38, 199, 2.2, 365, 349, 0.22, 1.4, 9, NULL, NULL, NULL, NULL, NULL, 1.44, NULL),
-- TACO 540: retinol='Tr', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(540, 'Feijoada', 71.8, 117, 489, 8.7, 6.5, 22, 11.6, 5.1, 1.4, 32, 32, 0.24, 105, 1.3, 278, 303, 0.15, 0.8, NULL, NULL, NULL, 0.08, 0.03, NULL, 0.93, NULL),
-- TACO 541: re='', rae='', riboflavina='Tr', piridoxina='Tr'
(541, 'Frango, com açafrão', 79.5, 113, 472, 9.7, 6.2, 50, 4.1, 0.2, 0.5, 13, 16, 0.09, 167, 0.8, 29, 256, 0.02, 0.5, 8, NULL, NULL, 0.03, NULL, NULL, 1.64, 5.3),
-- TACO 542: retinol='Tr', re='', rae='', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(542, 'Macarrão, molho bolognesa', 71.4, 120, 500, 4.9, 0.9, 7, 22.5, 0.8, 0.2, 11, 10, 0.22, 54, 1.4, 9, 84, 0.09, 0.8, NULL, NULL, NULL, 0.04, NULL, NULL, 1.44, NULL),
-- TACO 543: retinol='Tr', vitamina_c='Tr'
(543, 'Maniçoba', 76.4, 134, 562, 10.0, 8.7, 43, 3.4, 2.2, 1.5, 66, 24, 0.60, 55, 3.2, 407, 148, 0.16, 2.0, NULL, 222, 111, 0.04, 0.07, 0.05, 2.58, NULL),
-- TACO 544: colesterol='NA', retinol='Tr', tiamina='Tr', niacina='', vitamina_c='Tr'
(544, 'Quibebe', 81.1, 86, 361, 8.6, 2.7, NULL, 6.6, 1.7, 1.0, 8, 10, 0.05, 43, 0.8, 247, 153, 0.61, 1.6, NULL, 105, 52, NULL, 0.03, 0.04, NULL, NULL),
-- TACO 545: retinol='Tr', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(545, 'Salada, de legumes, com maionese', 82.0, 96, 402, 1.1, 7.0, 7, 8.9, 2.2, 0.9, 12, 9, 0.10, 22, 0.2, 228, 141, 0.04, 0.2, NULL, 283, 141, 0.04, NULL, 0.04, NULL, NULL),
-- TACO 546: colesterol='NA', retinol='NA', niacina='Tr'
(546, 'Salada, de legumes, cozida no vapor', 90.0, 35, 148, 2.0, 0.3, NULL, 7.1, 2.5, 0.6, 33, 19, 0.24, 45, 0.4, 3, 244, 0.17, 0.3, NULL, 510, 255, 0.05, 0.03, 0.03, NULL, 29.4),
-- TACO 547: retinol='Tr', riboflavina='Tr', piridoxina='Tr'
(547, 'Salpicão, de frango', 72.5, 148, 619, 13.9, 7.8, 53, 4.6, 0.4, 1.1, 9, 13, 0.03, 103, 0.3, 248, 149, 0.08, 0.4, NULL, 15, 7, 0.05, NULL, NULL, 1.48, 9.3),
-- TACO 548: fibra_g='', re='', rae='', tiamina='Tr', piridoxina='Tr', vitamina_c='Tr'
(548, 'Sarapatel', 75.0, 123, 515, 18.5, 4.4, 315, 1.1, NULL, 1.1, 12, 13, 0.10, 164, 7.2, 216, 199, 1.48, 1.8, 1464, NULL, NULL, NULL, 0.11, NULL, 3.84, NULL),
-- TACO 549: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr'
(549, 'Tabule', 85.8, 57, 240, 2.0, 1.2, NULL, 10.6, 2.1, 0.4, 19, 18, 0.37, 35, 0.6, 1, 188, 0.12, 0.6, NULL, NULL, NULL, 0.03, NULL, NULL, 0.60, 16.2),
-- TACO 550: retinol='Tr', riboflavina='Tr', piridoxina='Tr', niacina='', vitamina_c='Tr'
(550, 'Tacacá', 85.2, 47, 196, 7.0, 0.4, 71, 3.4, 0.2, 4.1, 45, 30, 0.12, 89, 0.9, 1349, 240, 0.22, 0.8, NULL, 35, 18, 0.05, NULL, NULL, NULL, NULL);
COMMIT;


-- BLOCO 12: alimentos 551 a 597
BEGIN;
INSERT INTO alimento (id_alimento, descricao, umidade_g, energia_kcal, energia_kj, proteina_g, lipidios_g, colesterol, carboidratos_g, fibra_g, cinzas, calcio, magnesio, manganes, fosforo, ferro, sodio, potassio, cobre, zinco, retinol, re, rae, tiamina, riboflavina, piridoxina, niacina, vitamina_c) VALUES
-- TACO 551: fibra_g='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(551, 'Tapioca, com manteiga', 24.9, 348, 1455, 0.1, 10.9, 31, 63.6, NULL, 0.5, 30, 3, 0.06, 8, 0.2, 158, 19, 0.01, 0.0, 75, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 552: colesterol='NA', retinol='NA', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(552, 'Tucupi, com pimenta-de-cheiro', 91.9, 27, 114, 2.1, 0.3, NULL, 4.7, 0.2, 1.0, 28, 42, 0.52, 31, 1.1, 5, 391, 0.12, 0.9, NULL, 51, 25, NULL, NULL, 0.05, NULL, 46.4),
-- TACO 553: retinol='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(553, 'Vaca atolada', 75.0, 145, 606, 5.1, 9.3, 19, 10.1, 2.3, 0.5, 63, 16, 0.04, 72, 0.7, 26, 220, 0.12, 1.2, NULL, NULL, NULL, NULL, NULL, NULL, 0.77, NULL),
-- TACO 554: retinol='Tr', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(554, 'Vatapá', 58.4, 255, 1066, 6.0, 23.2, 44, 9.7, 1.7, 2.7, 47, 39, 0.48, 108, 1.4, 880, 209, 0.28, 0.9, NULL, NULL, NULL, NULL, NULL, NULL, 1.80, NULL),
-- TACO 555: re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(555, 'Virado à paulista', 48.6, 307, 1284, 10.2, 25.6, 66, 14.1, 2.2, 1.5, 41, 22, 0.15, 135, 1.1, 346, 237, 0.07, 1.0, 10, NULL, NULL, 0.14, 0.05, NULL, 2.60, NULL),
-- TACO 556: colesterol='NA', retinol='NA', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(556, 'Yakisoba', 69.4, 113, 472, 7.5, 2.6, NULL, 18.3, 1.1, 2.2, 14, 13, 0.15, 83, 0.6, 794, 159, 0.06, 0.7, NULL, 62, 31, 0.16, NULL, NULL, 2.09, NULL),
-- TACO 557: colesterol='NA', calcio='Tr', sodio='Tr', retinol='NA', re='', rae='', vitamina_c='Tr'
(557, 'Amendoim, grão, cru', 6.4, 544, 2276, 27.2, 43.9, NULL, 20.3, 8.0, 2.2, NULL, 171, 1.96, 407, 2.5, NULL, 580, 0.78, 3.2, NULL, NULL, NULL, 0.10, 0.03, 0.76, 10.18, NULL),
-- TACO 558: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', vitamina_c='Tr'
(558, 'Amendoim, torrado, salgado', 1.7, 606, 2535, 22.5, 54.0, NULL, 18.7, 7.8, 3.2, 39, 159, 1.70, 261, 1.3, 376, 496, 0.68, 2.1, NULL, NULL, NULL, 0.08, NULL, 0.21, 7.47, NULL),
-- TACO 559: colesterol='NA', sodio='Tr', retinol='NA', re='', rae=''
(559, 'Ervilha, em vagem', 76.8, 88, 367, 7.5, 0.5, NULL, 14.2, 9.7, 1.0, 24, 42, 0.40, 152, 1.4, NULL, 311, 0.20, 1.2, NULL, NULL, NULL, 0.27, 0.07, 0.06, 1.16, 12.4),
-- TACO 560: colesterol='NA', retinol='NA', piridoxina='Tr', niacina='Tr', vitamina_c=''
(560, 'Ervilha, enlatada, drenada', 80.1, 74, 309, 4.6, 0.4, NULL, 13.4, 5.1, 1.4, 22, 23, 0.46, 79, 1.4, 372, 147, 0.14, 0.9, NULL, 9, 5, 0.07, 0.03, NULL, NULL, NULL),
-- TACO 561: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(561, 'Feijão, carioca, cozido', 80.4, 76, 320, 4.8, 0.5, NULL, 13.6, 8.5, 0.7, 27, 42, 0.28, 87, 1.3, 2, 255, 0.19, 0.7, NULL, NULL, NULL, 0.04, NULL, NULL, NULL, NULL),
-- TACO 562: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', riboflavina='Tr', vitamina_c=''
(562, 'Feijão, carioca, cru', 14.0, 329, 1377, 20.0, 1.3, NULL, 61.2, 18.4, 3.5, 123, 210, 1.02, 385, 8.0, NULL, 1352, 0.79, 2.9, NULL, NULL, NULL, 0.17, NULL, 0.65, 4.02, NULL),
-- TACO 563: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(563, 'Feijão, fradinho, cozido', 80.0, 78, 326, 5.1, 0.6, NULL, 13.5, 7.5, 0.8, 17, 38, 0.53, 85, 1.1, 1, 253, 0.10, 1.1, NULL, NULL, NULL, 0.12, NULL, NULL, NULL, NULL),
-- TACO 564: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr', vitamina_c='Tr'
(564, 'Feijão, fradinho, cru', 12.7, 339, 1419, 20.2, 2.4, NULL, 61.2, 23.6, 3.5, 78, 178, 1.43, 355, 5.1, 10, 1083, 0.70, 3.9, NULL, NULL, NULL, 0.14, 0.03, 0.26, NULL, NULL),
-- TACO 565: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(565, 'Feijão, jalo, cozido', 75.8, 93, 388, 6.1, 0.5, NULL, 16.5, 13.9, 1.0, 29, 44, 0.32, 121, 1.9, 1, 348, 0.24, 1.0, NULL, NULL, NULL, 0.13, NULL, 0.04, NULL, NULL),
-- TACO 566: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(566, 'Feijão, jalo, cru', 13.5, 328, 1372, 20.1, 0.9, NULL, 61.5, 30.3, 3.9, 98, 170, 0.99, 427, 7.0, 25, 1276, 0.95, 3.0, NULL, NULL, NULL, 0.10, NULL, 0.12, NULL, NULL),
-- TACO 567: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(567, 'Feijão, preto, cozido', 80.2, 77, 322, 4.5, 0.5, NULL, 14.0, 8.4, 0.8, 29, 40, 0.37, 88, 1.5, 2, 256, 0.20, 0.7, NULL, NULL, NULL, 0.06, NULL, 0.03, NULL, NULL),
-- TACO 568: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', riboflavina='Tr', vitamina_c=''
(568, 'Feijão, preto, cru', 14.9, 324, 1354, 21.3, 1.2, NULL, 58.8, 21.8, 3.8, 111, 188, 1.32, 471, 6.5, NULL, 1416, 0.83, 2.9, NULL, NULL, NULL, 0.12, NULL, 0.59, 4.60, NULL),
-- TACO 569: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(569, 'Feijão, rajado, cozido', 77.9, 85, 354, 5.5, 0.4, NULL, 15.3, 9.3, 0.9, 29, 42, 0.29, 113, 1.4, 1, 315, 0.23, 0.9, NULL, NULL, NULL, 0.09, NULL, 0.04, NULL, NULL),
-- TACO 570: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr', vitamina_c='Tr'
(570, 'Feijão, rajado, cru', 15.0, 326, 1363, 17.3, 1.2, NULL, 62.9, 24.0, 3.7, 111, 170, 1.17, 335, 18.6, 14, 1135, 0.84, 2.6, NULL, NULL, NULL, 0.07, 0.03, 0.07, NULL, NULL),
-- TACO 571: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(571, 'Feijão, rosinha, cozido', 82.6, 68, 284, 4.5, 0.5, NULL, 11.8, 4.8, 0.6, 19, 43, 0.46, 90, 1.2, 2, 241, 0.09, 1.3, NULL, NULL, NULL, NULL, NULL, NULL, 3.69, NULL),
-- TACO 572: colesterol='NA', retinol='NA', re='', rae='', piridoxina='Tr', vitamina_c='Tr'
(572, 'Feijão, rosinha, cru', 12.0, 337, 1410, 20.9, 1.3, NULL, 62.2, 20.6, 3.6, 68, 184, 1.08, 394, 5.3, 24, 1109, 0.60, 4.0, NULL, NULL, NULL, 0.16, 0.03, NULL, 3.92, NULL),
-- TACO 573: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(573, 'Feijão, roxo, cozido', 80.0, 77, 322, 5.7, 0.5, NULL, 12.9, 11.5, 0.8, 23, 34, 0.32, 106, 1.4, 1, 268, 0.22, 1.0, NULL, NULL, NULL, 0.15, NULL, 0.03, NULL, NULL),
-- TACO 574: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(574, 'Feijão, roxo, cru', 12.6, 331, 1387, 22.2, 1.2, NULL, 60.0, 33.8, 4.0, 120, 162, 1.34, 394, 6.9, 10, 1221, 1.04, 3.3, NULL, NULL, NULL, 0.26, NULL, 0.08, NULL, NULL),
-- TACO 575: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(575, 'Grão-de-bico, cru', 12.3, 355, 1484, 21.2, 5.4, NULL, 57.9, 12.4, 3.2, 114, 146, 3.16, 342, 5.4, 5, 1116, 0.67, 3.2, NULL, NULL, NULL, 0.52, NULL, 0.75, NULL, NULL),
-- TACO 576: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr'
(576, 'Guandu, cru', 11.4, 344, 1440, 19.0, 2.1, NULL, 64.0, 21.3, 3.5, 129, 166, 1.02, 269, 1.9, 2, 1215, 0.57, 2.0, NULL, NULL, NULL, 1.06, NULL, 0.07, 2.69, 1.5),
-- TACO 577: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(577, 'Lentilha, cozida', 76.3, 93, 388, 6.3, 0.5, NULL, 16.3, 7.9, 0.6, 16, 22, 0.29, 104, 1.5, 1, 220, 0.17, 1.1, NULL, NULL, NULL, 0.03, NULL, NULL, NULL, NULL),
-- TACO 578: colesterol='NA', sodio='Tr', retinol='NA', re='', rae='', riboflavina='Tr', vitamina_c=''
(578, 'Lentilha, crua', 11.5, 339, 1419, 23.2, 0.8, NULL, 62.0, 16.9, 2.6, 54, 94, 1.08, 368, 7.0, NULL, 887, 0.83, 3.5, NULL, NULL, NULL, 0.11, NULL, 0.42, 5.07, NULL),
-- TACO 579: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(579, 'Paçoca, amendoim', 1.8, 487, 2037, 16.0, 26.1, NULL, 52.4, 7.3, 3.8, 22, 101, 1.06, 198, 1.1, 167, 348, 0.38, 1.6, NULL, NULL, NULL, NULL, NULL, 1.20, NULL, NULL),
-- TACO 580: colesterol='NA', retinol='NA', re='', rae='', vitamina_c='Tr'
(580, 'Pé-de-moleque, amendoim', 2.9, 503, 2105, 13.2, 28.0, NULL, 54.7, 3.4, 1.1, 27, 108, 1.09, 171, 1.3, 16, 355, 0.43, 1.4, NULL, NULL, NULL, 0.04, 0.03, 0.11, 5.94, NULL),
-- TACO 581: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr', vitamina_c='Tr'
(581, 'Soja, farinha', 5.8, 404, 1690, 36.0, 14.6, NULL, 38.4, 20.2, 5.1, 206, 242, 2.87, 539, 13.1, 6, 1922, 1.29, 4.5, NULL, NULL, NULL, 0.20, 0.04, 0.03, NULL, NULL),
-- TACO 582: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(582, 'Soja, extrato solúvel, natural, fluido', 91.3, 39, 164, 2.4, 1.6, NULL, 4.3, 0.4, 0.5, 17, 15, 0.15, 53, 0.4, 57, 121, 0.08, 0.3, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 583: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', niacina='Tr'
(583, 'Soja, extrato solúvel, pó', 4.5, 459, 1920, 35.7, 26.2, NULL, 28.5, 7.3, 5.2, 359, 216, 2.68, 647, 7.0, 83, 1607, 1.19, 5.8, NULL, NULL, NULL, NULL, 0.11, 0.35, NULL, 9.2),
-- TACO 584: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(584, 'Soja, queijo (tofu)', 86.6, 64, 270, 6.6, 4.0, NULL, 2.1, 0.8, 0.7, 81, 38, 0.33, 130, 1.4, 1, 182, 0.18, 0.9, NULL, NULL, NULL, 0.04, NULL, 0.03, NULL, NULL),
-- TACO 585: colesterol='NA', manganes='*', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr'
(585, 'Tremoço, cru', 9.7, 381, 1595, 33.6, 10.3, NULL, 43.8, 32.3, 2.6, 177, 121, NULL, 265, 2.8, 3, 708, 0.79, 4.2, NULL, NULL, NULL, 0.24, NULL, 0.07, NULL, 25.0),
-- TACO 586: colesterol='NA', manganes='*', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(586, 'Tremoço, em conserva', 67.7, 121, 505, 11.1, 3.8, NULL, 12.4, 14.4, 5.0, 16, 4, NULL, 40, 0.3, 1809, 5, 0.27, 0.6, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 587: colesterol='NA', retinol='NA', re='', rae='', piridoxina='Tr', niacina='Tr', vitamina_c='Tr'
(587, 'Amêndoa, torrada, salgada', 3.1, 581, 2430, 18.6, 47.3, NULL, 29.5, 11.6, 1.5, 237, 222, 1.95, 493, 3.1, 279, 640, 0.93, 2.6, NULL, NULL, NULL, 0.29, 0.16, NULL, NULL, NULL),
-- TACO 588: colesterol='NA', retinol='NA', re='', rae='', niacina='Tr', vitamina_c='Tr'
(588, 'Castanha-de-caju, torrada, salgada', 3.5, 570, 2386, 18.5, 46.3, NULL, 29.1, 3.7, 2.6, 33, 237, 1.59, 594, 5.2, 125, 671, 1.92, 4.7, NULL, NULL, NULL, 0.29, 0.05, 0.39, NULL, NULL),
-- TACO 589: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(589, 'Castanha-do-Brasil, crua', 3.5, 643, 2690, 14.5, 63.5, NULL, 15.1, 7.9, 3.4, 146, 365, 1.10, 853, 2.3, 1, 651, 1.79, 4.2, NULL, NULL, NULL, 0.30, NULL, 0.44, NULL, NULL),
-- TACO 590: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', niacina='Tr'
(590, 'Coco, cru', 43.0, 406, 1701, 3.7, 42.0, NULL, 10.4, 5.4, 1.0, 6, 51, 1.00, 118, 1.8, 15, 354, 0.45, 0.9, NULL, NULL, NULL, NULL, NULL, 0.03, NULL, 2.5),
-- TACO 591: umidade_g='*', energia_kcal='*', energia_kj='*', proteina_g='*', lipidios_g='*', colesterol='*', carboidratos_g='*', fibra_g='*', cinzas='*', calcio='*', magnesio='*', manganes='*', fosforo='*', ferro='*', sodio='*', potassio='*', cobre='*', zinco='*', retinol='NA', re='', rae='', tiamina='*', riboflavina='*', piridoxina='*', niacina='*', vitamina_c='*'
(591, 'Coco, verde, cru', NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL, NULL),
-- TACO 592: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', vitamina_c='Tr'
(592, 'Farinha, de mesocarpo de babaçu, crua', 15.8, 329, 1376, 1.4, 0.2, NULL, 79.2, 17.9, 3.4, 61, 39, 0.38, 26, 18.3, 12, 362, 0.22, 0.3, NULL, NULL, NULL, NULL, NULL, NULL, 2.58, NULL),
-- TACO 593: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', vitamina_c='Tr'
(593, 'Gergelim, semente', 3.9, 584, 2442, 21.2, 50.4, NULL, 21.6, 11.9, 2.9, 825, 361, 2.67, 741, 5.4, 3, 546, 1.51, 5.2, NULL, NULL, NULL, 0.94, NULL, 0.13, 5.92, NULL),
-- TACO 594: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', niacina='Tr', vitamina_c='Tr'
(594, 'Linhaça, semente', 6.7, 495, 2072, 14.1, 32.3, NULL, 43.3, 33.5, 3.7, 211, 347, 2.81, 615, 4.7, 9, 869, 1.09, 4.4, NULL, NULL, NULL, 0.12, NULL, 0.13, NULL, NULL),
-- TACO 595: colesterol='NA', retinol='NA', re='', rae='', tiamina='Tr', riboflavina='Tr', piridoxina='Tr', niacina='Tr'
(595, 'Pinhão, cozido', 50.5, 174, 730, 3.0, 0.7, NULL, 43.9, 15.6, 1.8, 16, 53, 0.41, 166, 0.8, 1, 727, 0.18, 0.8, NULL, NULL, NULL, NULL, NULL, NULL, NULL, 27.7),
-- TACO 596: colesterol='NA', retinol='NA', tiamina='Tr', niacina='Tr'
(596, 'Pupunha, cozida', 54.5, 219, 914, 2.5, 12.8, NULL, 29.6, 4.3, 0.7, 28, 25, 0.13, 49, 0.5, 1, 303, 0.28, 0.3, NULL, 875, 438, NULL, 0.09, 0.03, NULL, 2.2),
-- TACO 597: colesterol='NA', retinol='NA', re='', rae='', riboflavina='Tr', vitamina_c='Tr'
(597, 'Noz, crua', 6.2, 620, 2594, 14.0, 59.4, NULL, 18.4, 7.2, 2.1, 105, 153, 4.05, 396, 2.0, 5, 533, 0.75, 2.1, NULL, NULL, NULL, 0.38, NULL, 0.13, 1.08, NULL);
COMMIT;
