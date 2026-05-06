import { Controller, Get, Query } from '@nestjs/common';
import { MassaService } from './massa.service';


@Controller('massa')
export class MassaController {
  constructor(private readonly service: MassaService) {}


  @Get('quilos-para-gramas')
  quilosParaGramas(@Query('valor') valor: number) {
    return {
      resultado: this.service.quilosParaGramas(Number(valor)),
      unidade: 'g',
    };
  }


  @Get('quilos-para-libras')
  quilosParaLibras(@Query('valor') valor: number) {
    return {
      resultado: this.service.quilosParaLibras(Number(valor)),
      unidade: 'lb',
    };
  }


  @Get('quilos-para-oncas')
  quilosParaOncas(@Query('valor') valor: number) {
    return {
      resultado: this.service.quilosParaOncas(Number(valor)),
      unidade: 'oz',
    };
  }
}


