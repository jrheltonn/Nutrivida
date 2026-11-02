import { Body, Controller, Get, Post, Render, Res } from '@nestjs/common';
import { AuthService } from '../auth/auth.service.js';
import { CadastroNutricionistaDto } from '../auth/DTOs/cadastroNutriDto.js';
import { Public } from '../auth/decorators/public.decorator.js';

// controller que roteia as paginas relacionadas a cadastro
// para testar o cadastro, entre em http://localhost:3000/cadastro/usuario

// TODO: pesquisar se existe uma maneira de fazer com que a url do botao seja a da pagina atual, e nao a da pagina que ele envia

@Controller('cadastro')
export class CadastroController {
    constructor(private authService: AuthService) {} 
    
    @Public()
    @Post('nutricionista')
    async CadastroNutricionista(@Body() formData: CadastroNutricionistaDto) {
        //delega a funcao de autenticação para o authService, que é responsável por lidar com a lógica de autenticação e cadastro
        const resultadoBase = await this.authService.signupNutri(formData);


        console.log('CRN recebido:', formData.crn);

        return {
            message: 'Cadastro de nutricionista efetuado com sucesso!',
            base: resultadoBase
        };

    }
    
    
    /*constructor(private usuarioBuilder: UsuarioBuilderCadastro) {} // aqui, o nest instancia UsuarioBuilderCadastro em usuarioBuilder
    // isso eh essencial pois permite que o nest administre a injecao de dependencia corretamente

    @Post('nutricionista')
    @Render('teste_cadastro_nutri')
    async getUsuarioCadastro(@Body() formData:UsuarioDto){ // o dto contem apenas email, nome e senha. O resto serah definido via app, por meio de metodos de edicao
        this.usuarioBuilder.buildUsuario(formData); 
    }

    @Post('fim_cadastro')
    getNutricionistaCadastro(@Body() crn: string) {
        this.usuarioBuilder.buildNutricionista(crn);
        const usuario = this.usuarioBuilder.getUsuario();

        console.log('Nome: %s\n', usuario.nome); // teste para avaliar a criacao do usuario
        console.log('Email: %s\n', usuario.email);
        console.log('UUID: %s\n', usuario.uuid);
        console.log('CRN: %s\n', usuario.perfilNutricionista.crn);
        return 'Cadastro efetuado com sucesso!';
    }
    // por outro lado, tenho que fazer um controlador para login e salvar a instancia do builder para injetar nas funcoes*/
}
