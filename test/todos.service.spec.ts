import { Test, TestingModule } from '@nestjs/testing';
import { TodosService } from '../src/todos/todos.service';
import { TODO_REPOSITORY, TodoRepository } from '../src/todos/todo.repository';
import { TodoStatus } from '../src/todos/todo-status.enum';

const mockRepo = (): jest.Mocked<TodoRepository> => ({
  create: jest.fn(),
  findAll: jest.fn(),
  findById: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

describe('TodosService', () => {
  let service: TodosService;
  let repo: jest.Mocked<TodoRepository>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TodosService,
        { provide: TODO_REPOSITORY, useFactory: mockRepo },
      ],
    }).compile();

    service = module.get<TodosService>(TodosService);
    repo = module.get(TODO_REPOSITORY);
  });

  it('creates a todo', async () => {
    repo.create.mockResolvedValue({ id: '1', title: 't', description: null, status: TodoStatus.PENDING, createdAt: new Date(), updatedAt: new Date() } as any);
    const created = await service.create({ title: 't' } as any);
    expect(repo.create).toHaveBeenCalledWith({ title: 't' });
    expect(created.title).toBe('t');
  });
});
