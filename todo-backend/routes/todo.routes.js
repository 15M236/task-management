import { Router } from 'express';
import Todo from '../models/Todo.js';

const router = Router();

/* GET all todos */
router.get('/', async (req, res) => {
  console.log(" / triggered");
  const todos = await Todo.findAll({
    order: [['createdAt', 'DESC']],
  });
  res.json(todos);
});

/* ADD todo */
router.post('/create/task', async (req, res) => {
  const todo = await Todo.create({
    title: req.body.title,
  });
  res.status(201).json(todo);
});

/* UPDATE todo */
router.put('/update/task/:id', async (req, res) => {
  const todo = await Todo.findByPk(req.params.id);

  if (!todo) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  await todo.update(req.body);
  res.json(todo);
});

/* DELETE todo */
router.delete('/:id', async (req, res) => {
  const deleted = await Todo.destroy({
    where: { id: req.params.id },
  });

  if (!deleted) {
    return res.status(404).json({ message: 'Todo not found' });
  }

  res.status(204).json({deleted : deleted});
});

export default router;
