import { Test, TestingModule } from '@nestjs/testing';
import { TodosService } from '../src/todos/todos.service';
import { Repository, UpdateResult, DeleteResult } from 'typeorm';
import { Todo } from '../src/todos/todo.entity';

// Mock the repository
const mockRepo = () => ({
  create: jest.fn(),
  save: jest.fn(),
  find: jest.fn(),
  findOneBy: jest.fn(),
  update: jest.fn(),
  delete: jest.fn(),
});

describe('TodosService', () => {
  let service: TodosService;
  let repo: ReturnType<typeof mockRepo>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        TodosService,
        { provide: 'TODO_REPOSITORY', useFactory: mockRepo },
      ],
    }).compile();

    service = module.get<TodosService>(TodosService);
    repo = module.get('TODO_REPOSITORY');
  });

  it('creates a todo', async () => {
    const mockTodo = { id: '1', title: 'Test', status: 'PENDING' } as Todo;
    repo.create.mockReturnValue(mockTodo);
    repo.save.mockResolvedValue(mockTodo);

    const result = await service.create({ title: 'Test' } as Partial<Todo>);

    expect(repo.create).toHaveBeenCalledWith({ title: 'Test' });
    expect(repo.save).toHaveBeenCalledWith(mockTodo);
    expect(result).toEqual(mockTodo);
  });

  it('finds all todos', async () => {
    const todos = [{ id: '1', title: 'Test' }] as Todo[];
    repo.find.mockResolvedValue(todos);

    const result = await service.findAll();
    expect(repo.find).toHaveBeenCalled();
    expect(result).toEqual(todos);
  });

  it('finds one todo by id', async () => {
    const todo = { id: '1', title: 'Test' } as Todo;
    repo.findOneBy.mockResolvedValue(todo);

    const result = await service.findOne('1');
    expect(repo.findOneBy).toHaveBeenCalledWith({ id: '1' });
    expect(result).toEqual(todo);
  });

  it('updates a todo', async () => {
    const updatedTodo = { id: '1', title: 'Updated' } as Todo;
    const updateResult: UpdateResult = { affected: 1, raw: undefined } as any;

    repo.update.mockResolvedValue(updateResult);
    repo.findOneBy.mockResolvedValue(updatedTodo);

    const result = await service.update('1', { title: 'Updated' });
    expect(repo.update).toHaveBeenCalledWith('1', { title: 'Updated' });
    expect(result).toEqual(updatedTodo);
  });

  it('removes a todo', async () => {
    const deleteResult: DeleteResult = { affected: 1, raw: undefined } as any;
    repo.delete.mockResolvedValue(deleteResult);

    await service.remove('1');
    expect(repo.delete).toHaveBeenCalledWith('1');
  });
});
