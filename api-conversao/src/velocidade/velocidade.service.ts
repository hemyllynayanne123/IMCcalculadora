import { Injectable } from '@nestjs/common';


@Injectable()
export class VelocidadeService {


  kmhParaMs(valor: number) {
    return valor / 3.6;
  }


  kmhParaMph(valor: number) {
    return valor * 0.621371;
  }


  noParaKmh(valor: number) {
    return valor * 1.852;
  }
}


