import { Request, Response } from 'express';
import TodoModel, { ToDo } from '../models/to-do.model';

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
    const { title, content, date } = req.body;
    let newToDo: ToDo;
    try {
      newToDo = new TodoModel({ title, content, date });
    }catch (error) {
      res.status(400).json({ message: 'Invalid to-do data', error });
      return;
    }
    try {
        await newToDo.save();
        res.status(201).json(newToDo);
    } catch (error) {
        res.status(500).json({ message: 'Error adding to-do item', error });
    }
}