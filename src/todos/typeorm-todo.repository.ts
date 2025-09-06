import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Todo } from './todo.entity';
import { TodoStatus } from './todo-status.enum';
import { TodoRepository } from './todo.repository';
import { DataSource } from 'typeorm';

@Injectable()
export class TypeOrmTodoRepository implements TodoRepository {
  private repo: Repository<Todo>;

  constructor(private readonly dataSource: DataSource) {
    this.repo = this.dataSource.getRepository(Todo);
  }

  async create(todo: Partial<Todo>): Promise<Todo> {
    const entity = this.repo.create(todo);
    return await this.repo.save(entity);
  }

  async findAll(status?: TodoStatus): Promise<Todo[]> {
    if (status) {
      return this.repo.find({ where: { status }, order: { createdAt: 'DESC' } });
    }
    return this.repo.find({ order: { createdAt: 'DESC' } });
  }

  async findById(id: string): Promise<Todo | null> {
    return this.repo.findOne({ where: { id } });
  }

  async update(id: string, data: Partial<Todo>): Promise<Todo> {
    const entity = await this.findById(id);
    if (!entity) throw new Error('Todo not found');
    Object.assign(entity, data);
    return this.repo.save(entity);
  }

  async delete(id: string): Promise<void> {
    await this.repo.delete(id);
  }
}
