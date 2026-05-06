import { Module } from '@nestjs/common';
import { MassaController } from './massa.controller';
import { MassaService } from './massa.service';

@Module({
  controllers: [MassaController],
  providers: [MassaService]
})
export class MassaModule {}
