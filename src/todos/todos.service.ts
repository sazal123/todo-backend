import { Injectable, Inject } from '@nestjs/common';
import { Todo } from './todo.entity';
import { Repository } from 'typeorm';

@Injectable()
export class TodosService {
  constructor(
    @Inject('TODO_REPOSITORY')
    private readonly todoRepository: Repository<Todo>,
  ) {}

  async create(dto: Partial<Todo>): Promise<Todo> {
    const todo = this.todoRepository.create(dto);
    return this.todoRepository.save(todo);
  }

  async findAll(): Promise<Todo[]> {
    return this.todoRepository.find();
  }

  async findOne(id: string): Promise<Todo | null> {
    return this.todoRepository.findOneBy({ id });
  }

  async update(id: string, dto: Partial<Todo>): Promise<Todo | null> {
    await this.todoRepository.update(id, dto);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    await this.todoRepository.delete(id);
  }
}
