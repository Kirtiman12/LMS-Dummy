import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './modules/users.module';
import { CoursesModule } from './modules/course.module'; 
import { InstructorsModule } from './modules/instructors.module'; // 

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root', 
      password: '123456789',
      database: 'cms_database',
      autoLoadEntities: true, // Keep autoLoadEntities as requested
      synchronize: true,
    }),
    UsersModule,
    CoursesModule,
    InstructorsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
