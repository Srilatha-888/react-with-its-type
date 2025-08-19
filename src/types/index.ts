export interface Todo {
  id: number;
  task: string;
}

export type ValidationState = {
  isValid: boolean;
  message: string;
  type?: 'error' | 'warning' | 'info';
}