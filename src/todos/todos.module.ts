import { Module } from '@nestjs/common';
import { TodosController } from './todos.controller';
import { TodosService } from './todos.service';
import { todosProviders } from './todos.providers';
import { databaseProviders } from '../config/database.providers';

@Module({
  controllers: [TodosController],
  providers: [
    TodosService,
    ...todosProviders,
    ...databaseProviders, // <— must include this here
  ],
  exports: [TodosService],
})
export class TodosModule {}
