import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const adminPass = import.meta.env.VITE_ADMIN_PASSWORD || 'admin123';
    if (password === adminPass) {
      navigate('/admin');
    } else {
      alert('Incorrect password');
    }
  };

  return (
    <div style={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#fafafa' }}>
      <div style={{ width: '400px', padding: '50px', backgroundColor: 'white', boxShadow: '0 10px 40px rgba(0,0,0,0.05)', borderRadius: '2px' }}>
        <h1 style={{ textAlign: 'center', fontSize: '24px', fontWeight: 400, marginBottom: '40px', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Admin Login</h1>
        
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '25px' }}>
           <div>
             <label style={{ display: 'block', fontSize: '12px', textTransform: 'uppercase', marginBottom: '10px', letterSpacing: '0.1em' }}>Password</label>
             <input 
               type="password" 
               value={password}
               onChange={(e) => setPassword(e.target.value)}
               placeholder="Enter admin password"
               style={{ width: '100%', padding: '15px', border: '1px solid #ddd', outline: 'none' }} 
             />
           </div>
           <button className="btn" style={{ width: '100%', padding: '15px' }}>Access Dashboard</button>
        </form>
        
        <p style={{ textAlign: 'center', marginTop: '30px', fontSize: '13px', color: '#999' }}>
          Restricted access for authorized personnel only.
        </p>
      </div>
    </div>
  );
};

export default Login;
