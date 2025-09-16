import express from 'express';
import { addToDo, getToDoList } from '../controllers/to-do.controller';

const router = express.Router();

router.get('/', getToDoList);
router.post('/', addToDo);

export default router;