import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { Todo } from '../todos/todo.entity';
import { User } from '../users/user.entity';
import { config } from 'dotenv';

config();

export const AppDataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST || '127.0.0.1',
  port: Number(process.env.DB_PORT) || 3306,
  username: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'rootpassword',
  database: process.env.DB_NAME || 'todo_app',
  synchronize: false,
  logging: true,
  entities: [Todo, User],
  migrations: [__dirname + '/../migrations/*{.ts,.js}'],
});
