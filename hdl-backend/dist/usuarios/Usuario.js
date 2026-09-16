export class Usuario {
    uuid;
    nome;
    email;
    senha_hash;
    telefone;
    foto;
    perfilPaciente;
    perfilResponsavel;
    perfilNutricionista;
    documentos;
    constructor(uuid, nome, email, senha_hash) {
        this.uuid = uuid;
        this.nome = nome;
        this.email = email;
        this.senha_hash = senha_hash;
    }
    getUuid() {
        return this.uuid;
    }
    getNome() {
        return this.nome;
    }
    getEmail() {
        return this.email;
    }
    getPerfilNutricionista() {
        return this.perfilNutricionista;
    }
    setPerfilNutricionista(perfilNutricionista) {
        this.perfilNutricionista = perfilNutricionista;
    }
}
//# sourceMappingURL=Usuario.js.map