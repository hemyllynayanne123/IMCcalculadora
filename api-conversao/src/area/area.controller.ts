import { Controller, Get, Query } from '@nestjs/common';
import { AreaService } from './area.service';


@Controller('area')
export class AreaController {
  constructor(private readonly service: AreaService) {}


  @Get('m2-para-km2')
  m2ParaKm2(@Query('valor') valor: number) {
    return {
      resultado: this.service.m2ParaKm2(Number(valor)),
      unidade: 'km²',
    };
  }


  @Get('m2-para-acres')
  m2ParaAcres(@Query('valor') valor: number) {
    return {
      resultado: this.service.m2ParaAcres(Number(valor)),
      unidade: 'acres',
    };
  }


  @Get('m2-para-pes')
  m2ParaPes(@Query('valor') valor: number) {
    return {
      resultado: this.service.m2ParaPes(Number(valor)),
      unidade: 'ft²',
    };
  }
}


