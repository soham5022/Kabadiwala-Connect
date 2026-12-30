import AnalysisPanel from './AnalysisPanel'
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { AppProvider } from './context/AppContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppProvider>
      <App />
    <AnalysisPanel />
    </AppProvider>
  </React.StrictMode>
);
