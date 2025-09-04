import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { InstructorsService } from '../services/instructor.service';
import { InstructorsController } from '../controllers/instructors.controller';
import { Instructor } from '../entities/instructor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Instructor])],
  providers: [InstructorsService],
    controllers: [InstructorsController],
  exports: [InstructorsService], 
})
export class InstructorsModule {}
