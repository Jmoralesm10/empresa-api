import { Column, CreateDateColumn, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { Departamento } from '../departamentos/departamento.entity';

@Entity('empleados')
export class Empleado {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  nombre: string;

  @Column({ length: 150 })
  apellido: string;

  @Column({ unique: true })
  email: string;

  @Column({ type: 'varchar', length: 30, nullable: true })
  telefono?: string;

  @Column({ type: 'decimal', precision: 12, scale: 2 })
  salario: number;

  @CreateDateColumn({ name: 'fecha_contratacion' })
  fechaContratacion: Date;

  @Column({ length: 150 })
  cargo: string;

  @Column({ default: true })
  activo: boolean;

  @ManyToOne(() => Departamento, (departamento) => departamento.empleados, {
    nullable: false,
    eager: true,
    onDelete: 'RESTRICT',
  })
  departamento: Departamento;
}


