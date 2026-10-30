export const jwtConstants = {
    secret: process.env.JWT_SECRET || 'sua_chave_secreta', 
    refreshSecret: process.env.JWT_REFRESH_SECRET || 'sua_chave_secreta_para_atualizar',
}