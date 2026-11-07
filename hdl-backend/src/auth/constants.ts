// Carrega o .env antes de ler 
import 'dotenv/config';

// funçao auxiliar para exigir variáveis de ambiente obrigatórias
function exigirEnv(nome: string): string {
    const valor = process.env[nome];
    if (!valor) {
        throw new Error(`Variável de ambiente ${nome} não configurada`);
    }
    return valor;
}

// se faltar a chave, a aplicação falha ao iniciar em vez de usar uma chave pública
export const jwtConstants = {
    get secret() { return exigirEnv('JWT_SECRET'); },
    get refreshSecret() { return exigirEnv('JWT_REFRESH_SECRET'); },
};
