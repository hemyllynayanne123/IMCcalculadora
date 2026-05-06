import { Controller, Get, Query } from '@nestjs/common';
import { VelocidadeService } from './velocidade.service';


@Controller('velocidade')
export class VelocidadeController {


  constructor(private readonly service: VelocidadeService) {}


  @Get('kmh-para-ms')
  kmhParaMs(@Query('valor') valor: number) {
    return {
      resultado: this.service.kmhParaMs(Number(valor)),
      unidade: 'm/s',
    };
  }


  @Get('kmh-para-mph')
  kmhParaMph(@Query('valor') valor: number) {
    return {
      resultado: this.service.kmhParaMph(Number(valor)),
      unidade: 'mph',
    };
  }


  @Get('no-para-kmh')
  noParaKmh(@Query('valor') valor: number) {
    return {
      resultado: this.service.noParaKmh(Number(valor)),
      unidade: 'km/h',
    };
  }
}

