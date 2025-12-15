CREATE DATABASE unifecaf_flix;

USE unifecaf_flix;

CREATE TABLE tbl_filmes (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(80) NOT NULL,
    sinopse TEXT,
    duracao TIME,
    data_lancamento DATE,
    data_relancamento DATE,
    foto_capa VARCHAR(200),
    valor_unitario FLOAT,
    UNIQUE INDEX (id UNIQUE)
);

-- Inserindo dados de teste (Seed)
INSERT INTO tbl_filmes (nome, sinopse, duracao, data_lancamento, foto_capa, valor_unitario) 
VALUES 
('O Poderoso Chefão', 'Uma família mafiosa luta para manter o poder.', '02:55:00', '1972-03-24', 'https://exemplo.com/chefao.jpg', 25.00),
('Interestelar', 'Exploradores viajam por um buraco de minhoca no espaço.', '02:49:00', '2014-11-06', 'https://exemplo.com/interestelar.jpg', 29.90),
('Vingadores: Ultimato', 'Os heróis tentam reverter as ações de Thanos.', '03:01:00', '2019-04-25', 'https://exemplo.com/vingadores.jpg', 35.50);