export type Category = 'Work' | 'Personal' | 'Shopping';
// Тип для категории задачи — ограничен только тремя строковыми значениями.

export type Todo = {
  id: number;
  text: string;
  completed: boolean;
  category: Category;
};
// Тип задачи — содержит уникальный id, текст задачи, булево значение, завершена ли задача, и категорию из Category.