import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Course } from '../entities/course.entity';
import { Instructor } from '../entities/instructor.entity';

@Injectable()
export class CoursesService {
  constructor(
    @InjectRepository(Course)
    private courseRepository: Repository<Course>,
    @InjectRepository(Instructor)
    private instructorRepository: Repository<Instructor>,
  ) { }

  async create(course: Course): Promise<Course> {
    return this.courseRepository.save(course);
  }

  async findAll(): Promise<Course[]> {
    return this.courseRepository.find();
  }

  async removeCourse(id: number): Promise<void> {
    await this.courseRepository.delete(id);
  }

  async updateCourse(id: number, updatedData: Partial<Course>): Promise<Course> {
    await this.courseRepository.update(id, updatedData);
    const updatedCourse = await this.courseRepository.findOne({ where: { id } });

    if (!updatedCourse) {
      throw new NotFoundException(`Course with ID ${id} not found.`);
    }
    return updatedCourse;
  }

  async assignInstructor(courseId: number, instructorId: number): Promise<Course> {
    const course = await this.courseRepository.findOne({ where: { id: courseId }, relations: ['instructor'] });
    const instructor = await this.instructorRepository.findOne({ where: { id: instructorId } });
    if (!course) throw new NotFoundException(`Course with ID ${courseId} not found`);
    if (!instructor) throw new NotFoundException(`Instructor with ID ${instructorId} not found`);

    course.instructor = instructor;
    return this.courseRepository.save(course);
  }

  // New method to assign instructor based on course code
  async assignInstructorByCourseCode(courseCode: string, instructorId: number): Promise<Course> {
    const course = await this.courseRepository.findOne({ where: { courseCode } });
    if (!course) throw new NotFoundException(`Course with code ${courseCode} not found`);

    const instructor = await this.instructorRepository.findOne({ where: { id: instructorId } });
    if (!instructor) throw new NotFoundException(`Instructor with ID ${instructorId} not found`);

    course.instructor = instructor;
    return this.courseRepository.save(course);
  }
  
  // New method to get the total number of courses
  async getTotalCourses(): Promise<number> {
    return this.courseRepository.count();
  }
}