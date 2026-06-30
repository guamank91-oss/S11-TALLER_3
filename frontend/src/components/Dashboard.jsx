import { useState, useEffect } from 'react';

const Dashboard = ({ onLogout }) => {
    const [datos, setDatos] = useState(null);
    const [error, setError] = useState('');
    const [cargando, setCargando] = useState(true);

    useEffect(() => {
        const obtenerPerfil = async () => {
            try {
                // Obtener el JWT de LocalStorage
                const token = localStorage.getItem('token');
                
                if (!token) {
                    throw new Error('No hay token guardado. Debes iniciar sesión.');
                }

                // Consumir Endpoint Protegido (/api/perfil)
                const respuesta = await fetch('http://localhost:5000/api/perfil', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}` // Enviamos el JWT en el header
                    }
                });

                const data = await respuesta.json();

                if (!respuesta.ok) {
                    throw new Error(data.error || 'Acceso denegado o token expirado');
                }

                // Validacion correcta del JWT -> guardamos los datos para mostrarlos
                setDatos(data);

            } catch (error) {
                setError(error.message);
                // Si falla la validación, borramos el token inválido
                localStorage.removeItem('token');
            } finally {
                setCargando(false);
            }
        };

        obtenerPerfil();
    }, []);

    if (cargando) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-slate-900"></div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="max-w-lg w-full p-8 space-y-6 bg-white rounded-2xl shadow-xl text-center">
                <div className="mx-auto w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Error de Autenticación</h2>
                <p className="text-red-600 font-medium">{error}</p>
                <button 
                    onClick={onLogout}
                    className="mt-6 w-full py-3 bg-slate-900 text-white rounded-xl hover:bg-slate-800 transition-colors font-semibold"
                >
                    Volver al Login
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-lg w-full p-8 space-y-6 bg-white rounded-2xl shadow-xl">
            <div className="text-center">
                <div className="mx-auto w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                    <svg className="w-8 h-8 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900">Panel Protegido</h2>
                <p className="text-slate-500 mt-2">¡Validación de JWT exitosa!</p>
            </div>

            <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
                <h3 className="font-bold text-slate-700 mb-2">Mensaje del Servidor:</h3>
                <p className="text-slate-600 text-sm mb-4">{datos.mensaje}</p>

                <h3 className="font-bold text-slate-700 mb-2">Tus Datos Extraídos del Token:</h3>
                <pre className="bg-slate-900 text-emerald-400 p-4 rounded-lg text-xs overflow-x-auto">
                    {JSON.stringify(datos.datosExtraidosDelToken, null, 2)}
                </pre>
            </div>

            <button 
                onClick={() => {
                    localStorage.removeItem('token'); // Cerrar sesión
                    onLogout();
                }}
                className="w-full py-3 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 hover:text-red-700 transition-colors font-semibold border border-red-200"
            >
                Cerrar Sesión (Borrar JWT)
            </button>
        </div>
    );
};

export default Dashboard;
