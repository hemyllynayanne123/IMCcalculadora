import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ComprimentoModule } from './comprimento/comprimento.module';
import { MassaModule } from './massa/massa.module';
import { AreaModule } from './area/area.module';
import { TemperaturaModule } from './temperatura/temperatura.module';
import { VelocidadeModule } from './velocidade/velocidade.module';

@Module({
  imports: [ComprimentoModule, MassaModule, AreaModule, TemperaturaModule, VelocidadeModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
