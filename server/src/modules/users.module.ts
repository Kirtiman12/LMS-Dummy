import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersController } from '../controllers/users.controller';
import { UsersService } from '../services/users.service';
import { User } from '../entities/user.entity';
import { Role } from '../entities/role.entity';
import { UserRole } from '../entities/user-role.entity';
import { InstructorsService } from 'src/services/instructor.service';
import { InstructorsModule } from 'src/modules/instructors.module';

@Module({
  imports: [TypeOrmModule.forFeature([User, Role, UserRole]), InstructorsModule],
  controllers: [UsersController],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
