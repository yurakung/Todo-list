import React from 'react';

interface Props {
  id: number;
  title: string;
  completed: boolean;
  onToggle: (id: number, completed: boolean) => void;
  onDelete: (id: number) => void;
}

const TodoItem: React.FC<Props> = ({ id, title, completed, onToggle, onDelete }) => {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        <input
          type="checkbox"
          className="form-check-input me-2"
          checked={completed}
          onChange={() => onToggle(id, !completed)}
        />
        <span style={{ textDecoration: completed ? 'line-through' : 'none' }}>{title}</span>
      </div>
      <button className="btn btn-sm btn-danger" onClick={() => onDelete(id)}>Delete</button>
    </li>
  );
};

export default TodoItem;
