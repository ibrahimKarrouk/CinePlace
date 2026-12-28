// Application entry point: connects React with Redux and routing
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { store } from './app/store';
import './styles/index.css';
import './styles/oualid-cinema.css';
import './styles/box-office.css';

// HashRouter works with GitHub Pages (no 404 error on page refresh)
ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <HashRouter>
      <App />
    </HashRouter>
  </Provider>
);
