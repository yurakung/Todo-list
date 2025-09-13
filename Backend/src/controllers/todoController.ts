// src/controllers/todoController.ts
import { Request, Response } from 'express';
import Todo from '../models/todoModel';

export const getTodos = async (req: Request, res: Response) => {
  const todos = await Todo.findAll();
  res.json(todos);
};

export const createTodo = async (req: Request, res: Response) => {
  const { title } = req.body;
  const todo = await Todo.create({ title, completed: false });
  res.json(todo);
};

export const updateTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { completed } = req.body;
  const todo = await Todo.findByPk(id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  todo.completed = completed;
  await todo.save();
  res.json(todo);
};

export const deleteTodo = async (req: Request, res: Response) => {
  const { id } = req.params;
  const todo = await Todo.findByPk(id);
  if (!todo) return res.status(404).json({ message: 'Todo not found' });
  await todo.destroy();
  res.json({ message: 'Deleted successfully' });
};
