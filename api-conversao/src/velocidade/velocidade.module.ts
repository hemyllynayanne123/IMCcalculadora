import { Module } from '@nestjs/common';
import { VelocidadeController } from './velocidade.controller';
import { VelocidadeService } from './velocidade.service';

@Module({
  controllers: [VelocidadeController],
  providers: [VelocidadeService]
})
export class VelocidadeModule {}
