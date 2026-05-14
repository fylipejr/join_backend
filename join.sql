create table CLIENTE(
id serial primary key,
nome varchar(255)
);
create table PEDIDO(
id serial primary key,
item varchar(255),
valor decimal(10,2),
id_cliente integer references CLIENTE(id) ON DELETE CASCADE
);
INSERT INTO CLIENTE (nome) VALUES ('vitor'), ('eric'), ('ale');
INSERT INTO PEDIDO (item, valor, id_cliente) VALUES ('mouse',89.99, 1);
INSERT INTO PEDIDO (item, valor, id_cliente) VALUES ('teclado',200.99, 2);
INSERT INTO PEDIDO (item, valor, id_cliente) VALUES ('ps5',2000.99, 3);

SELECT
	c.nome as pessoas,
	p.item,
	p.valor as preco
FROM
	cliente c
INNER JOIN
	pedido p on c.id = p.id_cliente;