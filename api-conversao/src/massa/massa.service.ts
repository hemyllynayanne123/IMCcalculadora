import { Injectable } from '@nestjs/common';


@Injectable()
export class MassaService {


  quilosParaGramas(valor: number) {
    return valor * 1000;
  }


  quilosParaLibras(valor: number) {
    return valor * 2.20462;
  }


  quilosParaOncas(valor: number) {
    return valor * 35.274;
  }
}

