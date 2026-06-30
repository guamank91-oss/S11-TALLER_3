import { useState } from 'react';

const Login = ({ onGoToRegister, onLoginSuccess }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errores, setErrores] = useState({ email: '', password: '', general: '' });
    const [cargando, setCargando] = useState(false);

    const validarFormulario = () => {
        let esValido = true;
        const nuevosErrores = { email: '', password: '', general: '' };

        // Validar Email
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email) {
            nuevosErrores.email = 'El correo electrónico es requerido';
            esValido = false;
        } else if (!emailRegex.test(email)) {
            nuevosErrores.email = 'El formato del correo es inválido';
            esValido = false;
        }

        // Validar Password
        if (!password) {
            nuevosErrores.password = 'La contraseña es requerida';
            esValido = false;
        } else if (password.length < 6) {
            nuevosErrores.password = 'La contraseña debe tener al menos 6 caracteres';
            esValido = false;
        }

        setErrores(nuevosErrores);
        return esValido;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!validarFormulario()) return;

        setCargando(true);
        setErrores({ ...errores, general: '' });

        try {
            const respuesta = await fetch('http://localhost:5000/api/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ email, password }),
            });

            const data = await respuesta.json();

            if (!respuesta.ok) {
                throw new Error(data.error || 'Error en la autenticación');
            }

            // REQUISITO OBLIGATORIO DEL PROFESOR:
            console.log("=========================================");
            console.log(" Token JWT recibido con éxito: ");
            console.log(data.token);
            console.log("=========================================");

            // Almacenar token en localStorage
            localStorage.setItem('token', data.token);
            
            // Redireccionar a la pantalla protegida
            if(onLoginSuccess) {
                onLoginSuccess();
            }
            
        } catch (error) {
            setErrores({ ...errores, general: error.message });
        } finally {
            setCargando(false);
        }
    };

    return (
        <div className="w-full max-w-md p-8 space-y-8 bg-white rounded-2xl shadow-xl border border-slate-100 transition-all duration-300 hover:shadow-2xl">
            <div className="text-center">
                <div className="flex justify-center mb-4">
                    <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center transform rotate-3 transition-transform hover:rotate-6">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                </div>
                <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">
                    Iniciar Sesión
                </h2>
                <p className="mt-2 text-sm text-slate-500">
                    Ingresa a tu cuenta para continuar
                </p>
            </div>

            {errores.general && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-100 flex items-start space-x-3 animate-in fade-in slide-in-from-top-2">
                    <svg className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                    </svg>
                    <p className="text-sm font-medium text-red-800">{errores.general}</p>
                </div>
            )}

            <form className="mt-8 space-y-6" onSubmit={handleSubmit} noValidate>
                <div className="space-y-4">
                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
                            Correo Electrónico
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className={`h-5 w-5 ${errores.email ? 'text-red-400' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                </svg>
                            </div>
                            <input
                                id="email"
                                name="email"
                                type="email"
                                autoComplete="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    if(errores.email) setErrores({...errores, email: ''});
                                }}
                                className={`appearance-none block w-full pl-10 pr-3 py-3 border ${errores.email ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-slate-200 focus:ring-slate-900 focus:border-slate-900'} rounded-xl bg-slate-50 focus:bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 transition-colors duration-200`}
                                placeholder="tu@email.com"
                            />
                        </div>
                        {errores.email && (
                            <p className="mt-2 text-sm text-red-600 animate-in fade-in slide-in-from-top-1">{errores.email}</p>
                        )}
                    </div>

                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-slate-700 mb-1">
                            Contraseña
                        </label>
                        <div className="relative">
                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <svg className={`h-5 w-5 ${errores.password ? 'text-red-400' : 'text-slate-400'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                                </svg>
                            </div>
                            <input
                                id="password"
                                name="password"
                                type="password"
                                autoComplete="current-password"
                                value={password}
                                onChange={(e) => {
                                    setPassword(e.target.value);
                                    if(errores.password) setErrores({...errores, password: ''});
                                }}
                                className={`appearance-none block w-full pl-10 pr-3 py-3 border ${errores.password ? 'border-red-300 focus:ring-red-500 focus:border-red-500' : 'border-slate-200 focus:ring-slate-900 focus:border-slate-900'} rounded-xl bg-slate-50 focus:bg-white text-slate-900 text-sm focus:outline-none focus:ring-2 transition-colors duration-200`}
                                placeholder="••••••••"
                            />
                        </div>
                        {errores.password && (
                            <p className="mt-2 text-sm text-red-600 animate-in fade-in slide-in-from-top-1">{errores.password}</p>
                        )}
                    </div>
                </div>

                <div>
                    <button
                        type="submit"
                        disabled={cargando}
                        className={`group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-semibold rounded-xl text-white ${cargando ? 'bg-slate-700 cursor-not-allowed' : 'bg-slate-900 hover:bg-slate-800 hover:shadow-lg active:scale-[0.98]'} transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-slate-900`}
                    >
                        {cargando ? (
                            <span className="flex items-center">
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                Cargando...
                            </span>
                        ) : (
                            'Iniciar Sesión'
                        )}
                    </button>
                </div>

                <div className="text-center mt-4">
                    <button
                        type="button"
                        onClick={onGoToRegister}
                        className="text-sm font-medium text-slate-500 hover:text-slate-900 transition-colors"
                    >
                        ¿No tienes cuenta? Regístrate aquí
                    </button>
                </div>
            </form>
        </div>
    );
};

export default Login;
