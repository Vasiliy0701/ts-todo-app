import React from 'react';
//Импортируем React — чтобы писать JSX
import ReactDOM from 'react-dom/client';
//Импортируем ReactDOM из react-dom/client — для рендера приложения в DOM.
import App from './App';
//Импортируем главный компонент App.
import './index.css';
//Импортируем глобальные стили из index.css.

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);


