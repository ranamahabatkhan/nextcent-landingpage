import React from 'react';

const Register = () => {
  const img = (name) => `/images/${name}`;

  return (
    <div style={{ fontFamily: 'Inter, Arial, sans-serif', minHeight: '100vh', background: '#fff', color: '#263238', padding: 40 }}>
      <div style={{ maxWidth: 900, margin: '0 auto', display: 'flex', gap: 40, alignItems: 'center' }}>
        <div style={{ flex: 1 }}>
          <h1 style={{ fontSize: 36, marginBottom: 12 }}>Create your account</h1>
          <p style={{ color: '#6B7280', marginBottom: 24 }}>Join thousands of organizations using Nexcent to manage memberships, payments and events.</p>

          <form style={{ display: 'grid', gap: 12 }}>
            <input placeholder="Full name" style={{ padding: 12, borderRadius: 8, border: '1px solid #E6E6E6' }} />
            <input placeholder="Email address" style={{ padding: 12, borderRadius: 8, border: '1px solid #E6E6E6' }} />
            <input placeholder="Password" type="password" style={{ padding: 12, borderRadius: 8, border: '1px solid #E6E6E6' }} />
            <button type="button" style={{ marginTop: 8, padding: 12, background: '#34A853', color: '#fff', border: 'none', borderRadius: 8 }}>Create account</button>
          </form>
        </div>

        <div style={{ width: 320 }}>
          <img src={img('register.jpg')} alt="register" style={{ width: '100%', borderRadius: 8 }} />
        </div>
      </div>
    </div>
  );
};

export default Register;
