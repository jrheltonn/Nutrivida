import { Body, Controller, Get, Post, Render, Res } from '@nestjs/common';
import { UsuarioDto } from './UsuarioDto.js';

@Controller('cadastro')
export class UsuarioController {
    @Post('nutricionista')
    getUsuarioCadastro(@Body() formData:UsuarioDto){
        console.log(formData.email);
        console.log(formData.nome);
    }
}
