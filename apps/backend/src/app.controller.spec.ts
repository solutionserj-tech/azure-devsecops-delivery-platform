import { Test } from '@nestjs/testing';
import { AppController } from './app.controller';

describe('AppController', () => {
  let controller: AppController;

  beforeEach(async () => {
    const moduleRef = await Test.createTestingModule({
      controllers: [AppController],
    }).compile();
    controller = moduleRef.get(AppController);
  });

  it('reports a healthy status', () => {
    expect(controller.health()).toMatchObject({
      status: 'healthy',
      service: 'task-manager-api',
    });
  });

  it('lists the initial tasks', () => {
    expect(controller.getTasks()).toHaveLength(2);
  });

  it('creates a task with a trimmed title', () => {
    const created = controller.createTask('  New task  ');
    expect(created).toMatchObject({ title: 'New task', completed: false });
    expect(controller.getTasks()).toContainEqual(created);
  });

  it.each(['', '   '])('rejects the empty title %j', (title) => {
    expect(controller.createTask(title)).toEqual({
      error: 'title is required',
    });
    expect(controller.getTasks()).toHaveLength(2);
  });
});
