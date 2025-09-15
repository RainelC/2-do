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