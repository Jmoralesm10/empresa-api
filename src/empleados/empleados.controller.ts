import { Body, Controller, Get, Param, ParseIntPipe, Patch, Post, Put } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiOkResponse, ApiCreatedResponse } from '@nestjs/swagger';
import { EmpleadosService } from './empleados.service';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';
import { Empleado } from './empleado.entity';

@ApiTags('empleados')
@Controller('empleados')
export class EmpleadosController {
  constructor(private readonly empleadosService: EmpleadosService) {}

  @Get()
  @ApiOperation({ summary: 'Listar todos los empleados activos' })
  @ApiOkResponse({ type: [Empleado] as any })
  findAllActivos() {
    return this.empleadosService.findAllActivos();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Obtener empleado por ID' })
  @ApiOkResponse({ type: Empleado as any })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.empleadosService.findOneById(id);
  }

  @Post()
  @ApiOperation({ summary: 'Crear nuevo empleado' })
  @ApiCreatedResponse({ type: Empleado as any })
  create(@Body() dto: CreateEmpleadoDto) {
    return this.empleadosService.create(dto);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Actualizar empleado' })
  @ApiOkResponse({ type: Empleado as any })
  update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateEmpleadoDto) {
    return this.empleadosService.update(id, dto);
  }

  @Patch(':id/deactivate')
  @ApiOperation({ summary: 'Desactivar empleado' })
  @ApiOkResponse({ type: Empleado as any })
  deactivate(@Param('id', ParseIntPipe) id: number) {
    return this.empleadosService.deactivate(id);
  }
}


