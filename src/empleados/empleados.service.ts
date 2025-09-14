import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Empleado } from './empleado.entity';
import { CreateEmpleadoDto } from './dto/create-empleado.dto';
import { UpdateEmpleadoDto } from './dto/update-empleado.dto';
import { Departamento } from '../departamentos/departamento.entity';

@Injectable()
export class EmpleadosService {
  constructor(
    @InjectRepository(Empleado)
    private readonly empleadoRepository: Repository<Empleado>,
    @InjectRepository(Departamento)
    private readonly departamentoRepository: Repository<Departamento>,
  ) {}

  async findAllActivos(): Promise<Empleado[]> {
    return this.empleadoRepository.find({
      where: { activo: true },
      relations: { departamento: true },
      order: { id: 'ASC' },
    });
  }

  async findOneById(id: number): Promise<Empleado> {
    const empleado = await this.empleadoRepository.findOne({
      where: { id },
      relations: { departamento: true },
    });
    if (!empleado) throw new NotFoundException('Empleado no encontrado');
    return empleado;
  }

  async create(dto: CreateEmpleadoDto): Promise<Empleado> {
    const departamento = await this.departamentoRepository.findOne({ where: { id: dto.departamentoId } });
    if (!departamento) throw new NotFoundException('Departamento no encontrado');
    const nuevo = this.empleadoRepository.create({
      nombre: dto.nombre,
      apellido: dto.apellido,
      email: dto.email,
      telefono: dto.telefono,
      salario: dto.salario,
      cargo: dto.cargo,
      activo: dto.activo ?? true,
      departamento,
    });
    return this.empleadoRepository.save(nuevo);
  }

  async update(id: number, dto: UpdateEmpleadoDto): Promise<Empleado> {
    const empleado = await this.findOneById(id);
    if (dto.departamentoId !== undefined) {
      const departamento = await this.departamentoRepository.findOne({ where: { id: dto.departamentoId } });
      if (!departamento) throw new NotFoundException('Departamento no encontrado');
      empleado.departamento = departamento;
    }
    if (dto.nombre !== undefined) empleado.nombre = dto.nombre;
    if (dto.apellido !== undefined) empleado.apellido = dto.apellido;
    if (dto.email !== undefined) empleado.email = dto.email;
    if (dto.telefono !== undefined) empleado.telefono = dto.telefono;
    if (dto.salario !== undefined) empleado.salario = dto.salario as unknown as number;
    if (dto.cargo !== undefined) empleado.cargo = dto.cargo;
    if (dto.activo !== undefined) empleado.activo = dto.activo;
    return this.empleadoRepository.save(empleado);
  }

  async deactivate(id: number): Promise<Empleado> {
    const empleado = await this.findOneById(id);
    empleado.activo = false;
    return this.empleadoRepository.save(empleado);
  }
}


