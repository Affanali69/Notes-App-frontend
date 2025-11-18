// frontend/src/pages/LoginPage.js
import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData.email, formData.password);
      await Swal.fire({
        icon: 'success',
        title: 'Login Successful!',
        text: 'Welcome to your Notes Dashboard',
        confirmButtonColor: '#28a745'
      });
      navigate('/notes');
    } catch (err) {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: 'Invalid email or password. Please try again.',
      });
      console.error(err);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center min-vh-100"
      style={{ background: 'linear-gradient(135deg, #11998e, #38ef7d)' }}
    >
      <div
        className="card p-4 rounded-4 shadow-lg"
        style={{
          maxWidth: '400px',
          width: '90%',
          background: '#fff',
          transform: 'perspective(1000px) rotateY(-3deg)',
        }}
      >
        <h2
          className="text-center mb-4 text-success fw-bold"
          style={{ textShadow: '1px 1px 3px #888' }}
        >
          🔑 Login to Notes
        </h2>

        <form onSubmit={handleSubmit}>
          {['email', 'password'].map((field) => (
            <div className="mb-3" key={field}>
              <label htmlFor={field} className="form-label fw-semibold">
                {field.charAt(0).toUpperCase() + field.slice(1)}
              </label>
              <input
                type={field === 'password' ? 'password' : 'email'}
                className="form-control form-control-lg shadow-sm"
                id={field}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                required
                style={{
                  borderRadius: '12px',
                  transition: '0.3s',
                }}
                onFocus={(e) =>
                  (e.target.style.boxShadow = '0 0 10px rgba(0, 128, 0, 0.6)')
                }
                onBlur={(e) =>
                  (e.target.style.boxShadow = '0 0 5px rgba(0,0,0,0.1)')
                }
              />
            </div>
          ))}

          <button
            type="submit"
            className="btn btn-success w-100 py-2 fw-bold shadow"
            style={{ borderRadius: '12px', transform: 'translateZ(5px)' }}
          >
            Login
          </button>
        </form>

        <p className="text-center mt-4 mb-0">
          Don't have an account?{' '}
          <Link to="/signup" className="text-decoration-none fw-semibold text-success">
            Signup here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
