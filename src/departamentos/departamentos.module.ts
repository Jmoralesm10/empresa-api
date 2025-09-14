import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Departamento } from './departamento.entity';
import { DepartamentosSeed } from './departamentos.seed';

@Module({
  imports: [TypeOrmModule.forFeature([Departamento])],
  providers: [DepartamentosSeed],
  exports: [TypeOrmModule],
})
export class DepartamentosModule {}
