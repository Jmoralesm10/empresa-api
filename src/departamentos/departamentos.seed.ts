import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Departamento } from './departamento.entity';

@Injectable()
export class DepartamentosSeed implements OnModuleInit {
  constructor(
    @InjectRepository(Departamento)
    private readonly departamentoRepository: Repository<Departamento>,
  ) {}

  async onModuleInit() {
    const total = await this.departamentoRepository.count();
    if (total === 0) {
      const defaults: Array<Partial<Departamento>> = [
        {
          nombre: 'Recursos Humanos',
          descripcion: 'Gestión de personal',
          presupuesto: 50000,
          ubicacion: 'Edificio A',
        },
        {
          nombre: 'Tecnología',
          descripcion: 'Desarrollo y soporte TI',
          presupuesto: 200000,
          ubicacion: 'Edificio B',
        },
      ];
      await this.departamentoRepository.save(
        defaults.map((d) => this.departamentoRepository.create(d)),
      );
    }
  }
}


