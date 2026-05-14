import Fastify from 'fastify';
import cors from '@fastify/cors';
import pg from 'pg';

const { Pool } = pg;

const fastify = Fastify({ logger: true });

await fastify.register(cors, {
  origin: true,
});

const pool = new Pool({
  host: 'localhost',
  port: 5432,
  database: 'seu_banco',
  user: 'seu_usuario',
  password: 'sua_senha',
});

fastify.get('/compras_facil', async (request, reply) => {
  const result = await pool.query(`
    SELECT
      c.nome as pessoa,
      p.item,
      p.valor as preco
    FROM
      cliente c
    INNER JOIN
      pedido p ON c.id = p.id_cliente
  `);
  return reply.send(result.rows);
});

await fastify.listen({ port: 3000, host: '0.0.0.0' });
console.log('Servidor rodando em http://localhost:3000');