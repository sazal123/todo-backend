import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';

import { UsersModule } from './users/users.module';
import { TodosModule } from './todos/todos.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST || '127.0.0.1',
      port: 3306,
      username: process.env.DB_USER || 'root',
      password: process.env.DB_PASS || 'rootpassword',
      database: process.env.DB_NAME || 'todo_app',
      autoLoadEntities: true,
      synchronize: false, // ✅ since you are using migrations
    }),
    UsersModule,
    TodosModule,
    AuthModule,
  ],
})
export class AppModule {}
