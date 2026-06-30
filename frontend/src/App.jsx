import { useState, useEffect } from 'react';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';

function App() {
  const [vista, setVista] = useState('login'); // 'login' | 'register' | 'dashboard'

  // Verificar si ya hay un token al cargar la app para redirigir directamente
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      setVista('dashboard');
    }
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-slate-200 p-4">
      
      {/* Ocultar botones de navegación si estamos en el dashboard */}
      {vista !== 'dashboard' && (
        <div className="mb-6 flex space-x-2 bg-white p-1 rounded-xl shadow-sm border border-slate-200">
          <button 
            onClick={() => setVista('login')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${vista === 'login' ? 'bg-slate-900 text-white shadow' : 'text-slate-500 hover:text-slate-900'}`}
          >
            Login
          </button>
          <button 
            onClick={() => setVista('register')}
            className={`px-4 py-2 text-sm font-semibold rounded-lg transition-all ${vista === 'register' ? 'bg-indigo-600 text-white shadow' : 'text-slate-500 hover:text-indigo-600'}`}
          >
            Registro
          </button>
        </div>
      )}

      {vista === 'login' && (
        <Login 
          onGoToRegister={() => setVista('register')} 
          onLoginSuccess={() => setVista('dashboard')} 
        />
      )}
      
      {vista === 'register' && (
        <Register onGoToLogin={() => setVista('login')} />
      )}

      {vista === 'dashboard' && (
        <Dashboard onLogout={() => setVista('login')} />
      )}
      
    </div>
  )
}

export default App;
