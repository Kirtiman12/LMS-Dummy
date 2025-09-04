import { Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { Role } from '../entities/role.entity';
import { UserRole } from '../entities/user-role.entity';
import { Instructor } from '../entities/instructor.entity'; // Import the Instructor entity
import { InstructorsService } from '../services/instructor.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User) private userRepository: Repository<User>,
    @InjectRepository(Role) private roleRepository: Repository<Role>,
    @InjectRepository(UserRole) private userRoleRepository: Repository<UserRole>,
    private readonly instructorsService: InstructorsService,
  ) {}

  async createUser(name: string, email: string, password: string, roleName: string, gender: string) {
    const hashedPassword = await bcrypt.hash(password, 10);

    // Handle instructor creation using InstructorsService
    if (roleName === 'instructor') {
      const instructor = new Instructor(); // Explicitly create an Instructor instance
      instructor.name = name;
      instructor.email = email;
      instructor.password = hashedPassword;
      instructor.gender = gender;
      instructor.role = roleName;

      return this.instructorsService.create(instructor);
    }

    // Handle admin creation
    const user = this.userRepository.create({ name, email, password: hashedPassword, gender });
    const savedUser = await this.userRepository.save(user);

    const role = await this.roleRepository.findOne({ where: { name: roleName } });
    if (!role) throw new Error(`Role ${roleName} not found`);

    const userRole = this.userRoleRepository.create({ user: savedUser, role });
    await this.userRoleRepository.save(userRole);

    return savedUser;
  }

async validateUser(email: string, password: string) {
    console.log('Validating user:', email); // Debug log
    let user = await this.userRepository.findOne({ where: { email }, relations: ['userRoles', 'userRoles.role'] });
    
    if (!user) {
      // Attempt to validate as instructor
      const instructor = await this.instructorsService.validateInstructor(email);
      if (instructor) {
        return { ...instructor, role: 'instructor' }; // Return instructor with role assigned
      } else {
        throw new UnauthorizedException('Invalid credentials');
      }
    } else {
      const isPasswordValid = await bcrypt.compare(password, user.password);
      if (!isPasswordValid) {
        throw new UnauthorizedException('Invalid credentials');
      }

      // Extract role information
      const role = user.userRoles[0]?.role?.name || 'user';
      console.log('User validated successfully:', email, 'Role:', role); // Debug log
      return { ...user, role };
    }
  }

  async getUserCount() {
    const adminCount = await this.userRepository.count();
    const instructorCount = await this.instructorsService.getInstructorCount();
    return { adminCount, instructorCount };
  }
}
