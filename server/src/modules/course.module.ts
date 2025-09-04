import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CoursesService } from '../services/courses.service';
import { CoursesController } from '../controllers/course.controller';
import { Course } from '../entities/course.entity';
import { Instructor } from '../entities/instructor.entity';
import { NotificationGateway } from 'src/controllers/notification.gateway';

@Module({
  imports: [TypeOrmModule.forFeature([Course, Instructor])],
  providers: [CoursesService , NotificationGateway],
  controllers: [CoursesController],
})
export class CoursesModule {}
