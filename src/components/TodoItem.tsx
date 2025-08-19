import React from 'react';
import { Todo } from '../types';

interface Props {
  todo: Todo;
  onDelete: (id: number) => void;
}

const TodoItem: React.FC<Props> = ({ todo, onDelete }) => {
  return (
    <li>
      <span className="task-text">{todo.task}</span>
      <button 
        onClick={() => onDelete(todo.id)} 
        className="delete-btn"
        aria-label={`Delete task: ${todo.task}`}
      >
        Delete
      </button>
    </li>
  );
};

export default TodoItem;
