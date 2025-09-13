import React, { useState, useEffect } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

const App: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState('');

  const API_URL = 'http://localhost:5000/api/todos';

  const fetchTodos = async () => {
    try {
      const res = await axios.get(API_URL);
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const handleAddTodo = async () => {
    if (!newTodo.trim()) return;
    try {
      const res = await axios.post(API_URL, { title: newTodo });
      setTodos([...todos, res.data]);
      setNewTodo('');
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTodos(todos.filter(todo => todo.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleToggle = async (todo: Todo) => {
    try {
      const res = await axios.put(`${API_URL}/${todo.id}`, { completed: !todo.completed });
      setTodos(todos.map(t => (t.id === todo.id ? res.data : t)));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="app-container d-flex flex-column align-items-center min-vh-100 py-5">
      <h2 className="mb-4 text-white">✨ My Todo List ✨</h2>
      <div className="input-group mb-4 w-50">
        <input
          type="text"
          className="form-control"
          placeholder="Add a new todo..."
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAddTodo()}
        />
        <button className="btn btn-gradient" onClick={handleAddTodo}>Add</button>
      </div>

      <div className="todo-grid w-75">
        {todos.map(todo => (
          <div key={todo.id} className={`todo-block card mb-3 shadow-sm ${todo.completed ? 'completed' : ''}`}>
            <div className="card-body d-flex justify-content-between align-items-center">
              <div className="d-flex align-items-center">
                <input
                  type="checkbox"
                  className="form-check-input me-3"
                  checked={todo.completed}
                  onChange={() => handleToggle(todo)}
                />
                <span>{todo.title}</span>
              </div>
              <button className="btn btn-sm btn-danger" onClick={() => handleDelete(todo.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
 