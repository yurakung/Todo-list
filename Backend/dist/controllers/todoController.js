import { Todo } from '../models/todoModel';
export const getTodos = async (req, res) => {
    const todos = await Todo.findAll();
    res.json(todos);
};
export const createTodo = async (req, res) => {
    const { title } = req.body;
    const todo = await Todo.create({ title });
    res.json(todo);
};
export const updateTodo = async (req, res) => {
    const { id } = req.params;
    const { completed } = req.body;
    const todo = await Todo.findByPk(id);
    if (todo) {
        todo.completed = completed;
        await todo.save();
        res.json(todo);
    }
    else {
        res.status(404).json({ message: 'Todo not found' });
    }
};
export const deleteTodo = async (req, res) => {
    const { id } = req.params;
    await Todo.destroy({ where: { id } });
    res.json({ message: 'Deleted successfully' });
};
//# sourceMappingURL=todoController.js.map