import { UsuarioDto } from '../UsuarioDto.js';
import { UsuarioBuilderCadastro } from './UsuarioBuilder.service.js';
export declare class CadastroController {
    private usuarioBuilder;
    constructor(usuarioBuilder: UsuarioBuilderCadastro);
    getUsuarioCadastro(formData: UsuarioDto): void;
    getNutricionistaCadastro(crn: string): string;
}
