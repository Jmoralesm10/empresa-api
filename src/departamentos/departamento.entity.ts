import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Empleado } from '../empleados/empleado.entity';

@Entity('departamentos')
export class Departamento {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion?: string;

  @Column({ type: 'decimal', precision: 12, scale: 2, default: 0 })
  presupuesto: number;

  @Column({ type: 'varchar', length: 150, nullable: true })
  ubicacion?: string;

  @CreateDateColumn({ name: 'fecha_creacion' })
  fechaCreacion: Date;

  @OneToMany(() => Empleado, (empleado) => empleado.departamento)
  empleados: Empleado[];
}


