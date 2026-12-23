// نقطة بداية التطبيق: تربط React بـ Redux وبالروتينغ
import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { HashRouter } from 'react-router-dom';
import App from './App';
import { store } from './app/store';
import './styles/index.css';

// HashRouter مناسب لـ GitHub Pages (لا يظهر خطأ 404 عند تحديث الصفحة)
ReactDOM.createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <HashRouter>
      <App />
    </HashRouter>
  </Provider>
);
