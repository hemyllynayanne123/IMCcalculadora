import { Injectable } from '@nestjs/common';


@Injectable()
export class AreaService {


  m2ParaKm2(valor: number) {
    return valor / 1000000;
  }


  m2ParaAcres(valor: number) {
    return valor * 0.000247105;
  }


  m2ParaPes(valor: number) {
    return valor * 10.7639;
  }
}


