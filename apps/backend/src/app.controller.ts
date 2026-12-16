import { Body, Controller, Get, Post } from '@nestjs/common';

@Controller()
export class AppController {
  // Almacenamiento en memoria: las tareas se reinician con el proceso.
  private tasks = [
    { id: 1, title: 'Configure Azure Pipelines', completed: false },
    { id: 2, title: 'Provision Azure with Terraform', completed: true },
  ];

  @Get('health')
  health() {
    return {
      status: 'healthy',
      service: 'task-manager-api',
      timestamp: new Date().toISOString(),
    };
  }

  @Get('tasks')
  getTasks() {
    return this.tasks;
  }

  @Post('tasks')
  createTask(@Body('title') title: string) {
    if (!title || !title.trim()) {
      return { error: 'title is required' };
    }
    const task = {
      id: Date.now(),
      title: title.trim(),
      completed: false,
    };
    this.tasks.push(task);
    return task;
  }
}
