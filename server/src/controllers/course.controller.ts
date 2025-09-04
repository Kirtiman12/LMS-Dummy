import { Controller, Post, Get, Delete, Put, Param, Body, Logger } from '@nestjs/common';
import { CoursesService } from '../services/courses.service';
import { Course } from '../entities/course.entity';

@Controller('api/courses')
export class CoursesController {
  private readonly logger = new Logger(CoursesController.name);

  constructor(private readonly coursesService: CoursesService) { }

  @Post()
  async create(@Body() course: Course): Promise<Course> {
    return this.coursesService.create(course);
  }

  @Get()
  async findAll(): Promise<Course[]> {
    return this.coursesService.findAll();
  }

  @Delete(':id')
  async remove(@Param('id') id: number): Promise<void> {
    return this.coursesService.removeCourse(id);
  }

  @Put(':id')
  async update(@Param('id') id: number, @Body() updatedData: Partial<Course>): Promise<Course> {
    return this.coursesService.updateCourse(id, updatedData);
  }

  @Post(':courseId/assign-instructor/:instructorId')
  async assignInstructor(
    @Param('courseId') courseId: number,
    @Param('instructorId') instructorId: number,
  ): Promise<Course> {
    return this.coursesService.assignInstructor(courseId, instructorId);
  }

  // New endpoint to assign instructor by course code
  @Post('assign-instructor/:courseCode')
  async assignInstructorByCourseCode(
    @Param('courseCode') courseCode: string,
    @Body('instructorId') instructorId: number,
  ): Promise<Course> {
    return this.coursesService.assignInstructorByCourseCode(courseCode, instructorId);
  }

  // New endpoint to get the total number of courses
  @Get('/count')
  async getTotalCourses(): Promise<number> {
    return this.coursesService.getTotalCourses();
  }
}