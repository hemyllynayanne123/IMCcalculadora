import { Controller, Get, Query } from '@nestjs/common';
import { TemperaturaService } from './temperatura.service';


@Controller('temperatura')
export class TemperaturaController {
  constructor(private readonly service: TemperaturaService) {}


  @Get('celsius-para-fahrenheit')
  cParaF(@Query('valor') valor: number) {
    return {
      resultado: this.service.celsiusParaFahrenheit(Number(valor)),
      unidade: '°F',
    };
  }


  @Get('celsius-para-kelvin')
  cParaK(@Query('valor') valor: number) {
    return {
      resultado: this.service.celsiusParaKelvin(Number(valor)),
      unidade: 'K',
    };
  }


  @Get('fahrenheit-para-celsius')
  fParaC(@Query('valor') valor: number) {
    return {
      resultado: this.service.fahrenheitParaCelsius(Number(valor)),
      unidade: '°C',
    };
  }
}

