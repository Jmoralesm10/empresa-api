import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EmpleadosService } from './empleados.service';
import { EmpleadosController } from './empleados.controller';
import { Empleado } from './empleado.entity';
import { Departamento } from '../departamentos/departamento.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Empleado, Departamento])],
  controllers: [EmpleadosController],
  providers: [EmpleadosService],
})
export class EmpleadosModule {}


