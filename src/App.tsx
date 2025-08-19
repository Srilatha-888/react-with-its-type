import React, { useState, useEffect } from 'react';
import { Todo, ValidationState } from './types';
import TodoItem from './components/TodoItem';
import './App.css';

const App: React.FC = () => {
  const [task, setTask] = useState('');
  const [todos, setTodos] = useState<Todo[]>(() => {
    const savedTodos = localStorage.getItem('todos');
    return savedTodos ? JSON.parse(savedTodos) : [];
  });
  const [validation, setValidation] = useState<ValidationState>({
    isValid: true,
    message: '',
    type: 'info'
  });
  
  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos));
  }, [todos]);

  const validateTask = (taskText: string): ValidationState => {
    if (taskText.trim() === '') {
      return {
        isValid: false,
        message: 'Task cannot be empty',
        type: 'error'
      };
    }
    
    if (taskText.length > 100) {
      return {
        isValid: false,
        message: 'Task is too long (max 100 characters)',
        type: 'error'
      };
    }
    
    const isDuplicate = todos.some(todo => 
      todo.task.toLowerCase() === taskText.trim().toLowerCase()
    );
    
    if (isDuplicate) {
      return {
        isValid: false,
        message: 'This task already exists',
        type: 'warning'
      };
    }
    
    return { isValid: true, message: '' };
  };
  
  const handleAdd = () => {
    const validationResult = validateTask(task);
    setValidation(validationResult);
    
    if (!validationResult.isValid) return;
    
    const newTodo: Todo = {
      id: Date.now(),
      task: task.trim(),
    };
    
    setTodos([...todos, newTodo]);
    setTask('');
  };
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setTask(value);
    
    if (!validation.isValid) {
      const newValidation = validateTask(value);
      setValidation(prev => ({
        ...prev,
        isValid: newValidation.isValid,
        message: newValidation.isValid ? '' : prev.message,
        type: newValidation.isValid ? 'info' : prev.type
      }));
    }
  };

  const handleDelete = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="App">
      <h1>Todo App</h1>
      <div className="input-container">
        <div className="input-wrapper">
          <input 
            type="text" 
            value={task} 
            onChange={handleInputChange}
            placeholder="Enter task"
            aria-label="Task input"
            aria-invalid={!validation.isValid}
            aria-describedby="task-error"
            className={!validation.isValid ? 'input-error' : ''}
            onKeyPress={(e) => e.key === 'Enter' && handleAdd()}
            maxLength={100}
          />
          {!validation.isValid && (
            <div 
              id="task-error" 
              className={`validation-message ${validation.type || 'error'}`}
              role="alert"
            >
              {validation.message}
            </div>
          )}
        </div>
        <button 
          onClick={handleAdd} 
          aria-label="Add task"
          disabled={!task.trim()}
        >
          Add Task
        </button>
      </div>

      {todos.length > 0 ? (
        <ul>
          {todos.map(todo => (
            <TodoItem key={todo.id} todo={todo} onDelete={handleDelete} />
          ))}
        </ul>
      ) : (
        <p>No tasks yet. Add one above!</p>
      )}
    </div>
  );
};

export default App;
