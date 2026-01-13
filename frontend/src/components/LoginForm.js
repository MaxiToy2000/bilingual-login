import React, { useState } from 'react';
import axios from 'axios';
import './LoginForm.css';

const translations = {
  en: {
    title: 'Login',
    username: 'Username',
    password: 'Password',
    loginButton: 'Login',
    language: 'Language',
    english: 'English',
    spanish: 'Spanish',
    loading: 'Logging in...',
    success: 'Login successful!',
    error: 'Error',
    close: 'Close'
  },
  es: {
    title: 'Iniciar Sesión',
    username: 'Nombre de Usuario',
    password: 'Contraseña',
    loginButton: 'Iniciar Sesión',
    language: 'Idioma',
    english: 'Inglés',
    spanish: 'Español',
    loading: 'Iniciando sesión...',
    success: '¡Inicio de sesión exitoso!',
    error: 'Error',
    close: 'Cerrar'
  }
};

const LoginForm = () => {
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [language, setLanguage] = useState('en');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ text: '', type: '' }); // type: 'success' or 'error'

  const t = translations[language];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    // Clear message when user starts typing
    if (message.text) {
      setMessage({ text: '', type: '' });
    }
  };

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
    // Clear message when language changes
    if (message.text) {
      setMessage({ text: '', type: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ text: '', type: '' });

    try {
      const response = await axios.post('http://localhost:8000/backend/login.php', {
        username: formData.username,
        password: formData.password,
        language: language
      }, {
        headers: {
          'Content-Type': 'application/json'
        }
      });

      if (response.data.success) {
        setMessage({ text: response.data.message, type: 'success' });
        // Reset form on success
        setFormData({ username: '', password: '' });
        // Optionally redirect or show success state
      }
    } catch (error) {
      if (error.response && error.response.data && error.response.data.message) {
        setMessage({ text: error.response.data.message, type: 'error' });
      } else {
        setMessage({ 
          text: language === 'en' 
            ? 'Network error. Please try again.' 
            : 'Error de red. Por favor, intente de nuevo.',
          type: 'error' 
        });
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <h1>{t.title}</h1>
          <div className="language-selector">
            <label htmlFor="language">{t.language}:</label>
            <select 
              id="language" 
              value={language} 
              onChange={handleLanguageChange}
              className="language-select"
            >
              <option value="en">{t.english}</option>
              <option value="es">{t.spanish}</option>
            </select>
          </div>
        </div>

        {message.text && (
          <div className={`message ${message.type}`}>
            <span>{message.text}</span>
            <button 
              className="close-button" 
              onClick={() => setMessage({ text: '', type: '' })}
              aria-label={t.close}
            >
              ×
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="form-group">
            <label htmlFor="username">{t.username}</label>
            <input
              type="text"
              id="username"
              name="username"
              value={formData.username}
              onChange={handleChange}
              required
              autoComplete="username"
              disabled={loading}
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">{t.password}</label>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              autoComplete="current-password"
              disabled={loading}
            />
          </div>

          <button 
            type="submit" 
            className="login-button"
            disabled={loading}
          >
            {loading ? t.loading : t.loginButton}
          </button>
        </form>

        <div className="demo-info">
          <p><strong>{language === 'en' ? 'Demo Credentials:' : 'Credenciales de Demostración:'}</strong></p>
          <p>{language === 'en' ? 'Username: admin, demo, or user1' : 'Usuario: admin, demo, o user1'}</p>
          <p>{language === 'en' ? 'Password: password123' : 'Contraseña: password123'}</p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;

