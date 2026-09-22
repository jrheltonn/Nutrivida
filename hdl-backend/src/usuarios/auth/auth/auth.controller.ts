import { Body, Controller, Post } from '@nestjs/common';
import { UsuarioDto } from '../../UsuarioDto.js';


@Controller('auth')
export class AuthController {

    @Post ('signup')
    async signup(@Body() body : UsuarioDto) {
        console.log({ body })
        return body;
    }


    @Post ('signin')
    async signin(@Body() body : UsuarioDto){
        console.log({ body })
        return body;
    }
}
