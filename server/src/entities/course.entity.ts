import { Entity, Column, PrimaryGeneratedColumn , ManyToOne } from 'typeorm';
import { Instructor } from '../entities/instructor.entity';

@Entity('courses')
export class Course {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  courseCode: string;

   @Column({ nullable: true }) 
  instructorId: number;

   @ManyToOne(() => Instructor, instructor => instructor.courses)
  instructor: Instructor;
}
