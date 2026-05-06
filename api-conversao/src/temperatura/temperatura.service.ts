import { Injectable } from '@nestjs/common';


@Injectable()
export class TemperaturaService {


  celsiusParaFahrenheit(c: number) {
    return (c * 9/5) + 32;
  }


  celsiusParaKelvin(c: number) {
    return c + 273.15;
  }


  fahrenheitParaCelsius(f: number) {
    return (f - 32) * 5/9;
  }
}



