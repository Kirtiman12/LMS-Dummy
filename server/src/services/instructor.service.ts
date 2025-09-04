import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Instructor } from '../entities/instructor.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class InstructorsService {
  constructor(
    @InjectRepository(Instructor) private instructorRepository: Repository<Instructor>,
  ) {}

  async create(instructor: Instructor): Promise<Instructor> {
    const hashedPassword = await bcrypt.hash(instructor.password, 10);
    const newInstructor = this.instructorRepository.create({ ...instructor, password: hashedPassword });
    return this.instructorRepository.save(newInstructor);
  }

  async validateInstructor(email: string): Promise<Instructor | null> {
    const instructor = await this.instructorRepository.findOne({ where: { email } });
    if (!instructor) {
      return null;
    }
    return instructor;
  }

  async findAll(): Promise<Instructor[]> {
    return this.instructorRepository.find({ select: ['name'] });
  }

  async findOne(id: number): Promise<Instructor> {
    const instructor = await this.instructorRepository.findOne({ where: { id } });
    if (!instructor) {
      throw new NotFoundException(`Instructor with ID ${id} not found`);
    }
    return instructor;
  }

  async update(id: number, instructor: Instructor): Promise<Instructor> {
    await this.instructorRepository.update(id, instructor);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.instructorRepository.delete(id);
  }

  async getInstructorCount(): Promise<number> {
    return this.instructorRepository.count();
  }


  // New method to get the total number of instructors
  async getTotalInstructors(): Promise<number> {
    return this.instructorRepository.count();
  }

  // Method to get gender breakdown of instructors
  async getGenderBreakdown(): Promise<{ male: number; female: number }> {
    const male = await this.instructorRepository.count({ where: { gender: 'male' } });
    const female = await this.instructorRepository.count({ where: { gender: 'female' } });
    return { male, female };
  }

}
