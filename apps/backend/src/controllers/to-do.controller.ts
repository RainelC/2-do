import { Request, Response } from 'express';
import TodoModel, { ToDo } from '../models/to-do.model';
import { MongooseError } from 'mongoose';

export const getToDoList = async (req: Request, res: Response) => {
  let toDoList : ToDo[] = [];
  try {
    toDoList = await TodoModel.find();
  } catch (error) {
      res.status(500).json({ message: 'Error fetching to-do list', error });
      res.json(toDoList);
  }
  res.status(200).json(toDoList);
}

export const addToDo = async (req: Request, res: Response) => {
  console.log('Request body:', req.body); 
  const { title, content, date } = req.body;

  // if (!title || !content || !date) {
  //   res.status(400).json({ message: 'Title, content, and date are required' });
  //   return;
  // } 
  let newToDo: ToDo;
    newToDo = new TodoModel({ title, content, date });
  try {
      await newToDo.save();
      res.status(201).json(newToDo);
  } catch (err: MongooseError | any) {
    if(err.error.name === 'ValidationError') {
      res.status(400).json({ message: err.error._message, error: err.error.message });
      return;
    }
    res.status(500).json({ message: 'Error adding to-do item', err });
  }
}