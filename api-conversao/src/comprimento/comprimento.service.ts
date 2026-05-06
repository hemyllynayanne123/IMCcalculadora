import { Injectable } from '@nestjs/common';


@Injectable()
export class ComprimentoService {


  metrosParaKm(valor: number) {
    return valor / 1000;
  }


  metrosParaMilhas(valor: number) {
    return valor * 0.000621371;
  }


  metrosParaPes(valor: number) {
    return valor * 3.28084;
  }
}



