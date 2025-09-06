import { Todo } from './todo.entity';
import { DataSource } from 'typeorm';

export const todosProviders = [
  {
    provide: 'TODO_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Todo),
    inject: ['DATA_SOURCE'], // must match databaseProviders token
  },
];
