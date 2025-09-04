import { Controller, Get, Post, Put, Delete, Body, Param , Res  } from '@nestjs/common';
import { InstructorsService } from '../services/instructor.service';
import { Instructor } from '../entities/instructor.entity';
import { Response } from 'express';

@Controller('api/instructors')
export class InstructorsController {
  constructor(private readonly instructorsService: InstructorsService) { }

  @Get()
  findAll(): Promise<{name: string} []> {
    return this.instructorsService.findAll();
  }

  @Get('count')
  async getTotalInstructors(): Promise<{ count: number }> {
    const count = await this.instructorsService.getTotalInstructors();
    console.log('Returned Count:', count); // Add log statement
    return { count }; // Ensure it returns an object with 'count' property
  }

   @Get('gender-breakdown')
  async getGenderBreakdown(): Promise<{ male: number; female: number }> {
    return this.instructorsService.getGenderBreakdown();
  }

 @Get(':id')
  async findOne(@Param('id') id: number, @Res() res: Response): Promise<void> {
    const instructor = await this.instructorsService.findOne(id);
    res.setHeader('Content-Type', 'application/json');
    res.json(instructor);
  }
  @Post()
  create(@Body() instructor: Instructor): Promise<Instructor> {
    return this.instructorsService.create(instructor);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() instructor: Instructor): Promise<Instructor> {
    return this.instructorsService.update(id, instructor);
  }

  @Delete(':id')
  remove(@Param('id') id: number): Promise<void> {
    return this.instructorsService.remove(id);
  }


}
