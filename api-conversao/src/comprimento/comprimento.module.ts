import { Module } from '@nestjs/common';
import { ComprimentoController } from './comprimento.controller';
import { ComprimentoService } from './comprimento.service';


@Module({
  controllers: [ComprimentoController],
  providers: [ComprimentoService],
})
export class ComprimentoModule {}


