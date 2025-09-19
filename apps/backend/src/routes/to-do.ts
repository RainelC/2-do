import express from 'express';
import { addToDo, getToDoById, getToDoList } from '../controllers/to-do.controller';

const router = express.Router();

router.get('/', getToDoList);
router.get('/:id', getToDoById);
router.post('/', addToDo);

export default router;