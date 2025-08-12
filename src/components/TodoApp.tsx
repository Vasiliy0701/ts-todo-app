import React, { useState } from 'react';
import type { Todo, Category } from '../types/todo';

// Импортируем React и хук useState для состояния.
// Импортируем типы Todo и Category.


const categories: Category[] = ['Work', 'Personal', 'Shopping'];

// Массив доступных категорий — для селекта.


const TodoApp: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodoText, setNewTodoText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category>('Work');

  // Создаём состояния:
  // todos — массив задач, изначально пустой.
  // newTodoText — текст новой задачи из инпута, изначально пустая строка.
  // selectedCategory — выбранная категория для фильтра, по умолчанию "Work".


  const addTodo = () => {
    if (!newTodoText.trim()) return;
    const newTodo: Todo = {
      id: Date.now(),
      text: newTodoText.trim(),
      completed: false,
      category: selectedCategory,
    };
    setTodos(prev => [...prev, newTodo]);
    setNewTodoText('');
  };

  // Функция добавления новой задачи:
  // Если текст пустой — ничего не делаем.
  // Создаём новый объект задачи с уникальным id по текущему времени, текстом, статусом "не выполнена", выбранной категорией.
  // Добавляем новую задачу в список, используя setTodos.
  // Очищаем поле ввода.


  const toggleTodo = (id: number) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  // Функция переключения статуса задачи (выполнена/не выполнена):
  // Создаём новый массив задач, где у задачи с нужным id меняется поле completed на противоположное.


  const filteredTodos = todos.filter(todo => todo.category === selectedCategory);

  // Отфильтровываем задачи, чтобы показывать только выбранную категорию.


  return (
    <div className="app-container">
      <h1>Todo App с категориями</h1>

    {/* Обёртка приложения с классом для стилей.
    Заголовок. */}


      <select
        className="category-select"
        value={selectedCategory}
        onChange={e => setSelectedCategory(e.target.value as Category)}
      >
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* Выпадающий список выбора категории. */}
      {/* При изменении значения обновляем selectedCategory. */}
      {/* Создаём <option> для каждой категории. */}


      <div className="new-todo-form">
        <input
          type="text"
          className="new-todo-input"
          value={newTodoText}
          onChange={e => setNewTodoText(e.target.value)}
          placeholder="Новая задача"
        />
        <button className="add-button" onClick={addTodo}>
          Добавить
        </button>
      </div>

      {/* Форма добавления новой задачи:
      Поле ввода, связанное с newTodoText.
      Кнопка "Добавить", вызывает addTodo. */}


      <ul className="todo-list">
        {filteredTodos.map(todo => (
          <li
            key={todo.id}
            className={`todo-item ${todo.completed ? 'completed' : ''}`}
            onClick={() => toggleTodo(todo.id)}
            title="Клик для отметки как выполнено"
          >
            {todo.text}
          </li>
        ))}
        {filteredTodos.length === 0 && <li className="no-todos">Задач нет</li>}
      </ul>

      {/* Список задач:
      Для каждой задачи создаём элемент <li> с классом todo-item и дополнительно completed, если задача выполнена.
      Клик по задаче переключает статус (выполнена/не выполнена).
      Если задач нет — выводим сообщение. */}


    </div>
  );
};

export default TodoApp;
