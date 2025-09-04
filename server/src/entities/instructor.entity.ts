import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { Course } from '../entities/course.entity';

@Entity('instructors')
export class Instructor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  email: string;

  @Column()
  password: string; // Ensure to use a hashed password for security

    @Column()
  gender: string;

  @Column()
  role: string;

  @OneToMany(() => Course, course => course.instructor)
  courses: Course[];
}
