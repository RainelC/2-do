import { Request, Response } from 'express';
import TodoModel, { ToDo } from '../models/to-do.model';
import { MongooseError } from 'mongoose';
import { ConvertStringToObjectId } from '../utils/mongo-helper';

export const getToDoList = async (req: Request, res: Response) => {
  let toDoList: ToDo[] = [];
  try {
    toDoList = await TodoModel.find();
  } catch (error) {
    res.status(500).json({ message: 'Error fetching to-do list', error });
    res.json(toDoList);
  }
  res.status(200).json(toDoList);
};

export const getToDoById = async (req: Request, res: Response) => {
  const id = req.params['id'];
  const _id = ConvertStringToObjectId(id);
  try {
    res.status(200).json(await TodoModel.find({ _id: _id }));
  } catch (error) {
    res.status(500).json(error);
  }
};

export const addToDo = async (req: Request, res: Response) => {
  console.log('Request body:', req.body);
  const { title, content, date } = req.body;

  let newToDo: ToDo;
  newToDo = new TodoModel({ title, content, date });
  try {
    await newToDo.save();
    res.status(201).json(newToDo);
  } catch (err: MongooseError | any) {
    console.log('Error details:', err);
    if (err.name === 'ValidationError') {
      res.status(400).json({ message: err._message, error: err.message });
      return;
    }
    res.status(500).json({ message: 'Error adding to-do item', err });
  }
};
