import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { AuthProvider } from './context/AuthContext';
import FirebaseInitializer from '@shared/components/FirebaseInitializer';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
      <FirebaseInitializer>
        <AuthProvider>
          <App />
        </AuthProvider>
      </FirebaseInitializer>
    </BrowserRouter>
  </React.StrictMode>
);
