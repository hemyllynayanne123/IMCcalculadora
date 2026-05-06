import { Controller, Get, Query } from '@nestjs/common';
import { ComprimentoService } from './comprimento.service';


@Controller('comprimento')
export class ComprimentoController {
  constructor(private readonly service: ComprimentoService) {}


  @Get('metros-para-km')
  metrosParaKm(@Query('valor') valor: number) {
    return {
      resultado: this.service.metrosParaKm(Number(valor)),
      unidade: 'km',
    };
  }


  @Get('metros-para-milhas')
  metrosParaMilhas(@Query('valor') valor: number) {
    return {
      resultado: this.service.metrosParaMilhas(Number(valor)),
      unidade: 'milhas',
    };
  }


  @Get('metros-para-pes')
  metrosParaPes(@Query('valor') valor: number) {
    return {
      resultado: this.service.metrosParaPes(Number(valor)),
      unidade: 'pés',
    };
  }
}

