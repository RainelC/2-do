import express from 'express';
import { getToDoList } from '../controllers/to-do.controller';

const router = express.Router();

router.get('/', getToDoList)

export default router;