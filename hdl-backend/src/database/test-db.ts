import 'dotenv/config';
import { Pool } from 'pg';

// ARQUIVO DEMONSTRACAO DE CONEXAO COM O BANCO DE DADOS DO SUPABASE

// DATABASE_URL: variavel de ambiente que conecta com o projeto. Adicione um .env e pegue 
// a chave no grupo

// para testar, rode tpx ts-node src/database/test-db.ts

async function main() {
    const connectionString = process.env.DATABASE_URL;
    if (!connectionString) throw new Error('Houve algum problema na definição das chaves');

    const pool = new Pool({ connectionString, max: 2}); // conecta-se de fato ao banco de dados

    try {
        const result = await pool.query('SELECT current_database() AS banco'); // a query em si. Importante fazer interfaces para mascarar as queries
        console.log('Conectado ao banco: ', result.rows[0].banco);

        const result_1 = await pool.query('SELECT * FROM usuario');
        console.log('Lista de Usuarios: ', result_1.rows[0]);
    } finally {
        await pool.end(); // finaliza a conexao
    }
}

main().catch((error: unknown) => {
    console.error('Falha ao conectar: ', error); // catch generico para qualquer erro
    process.exitCode = 1;
})