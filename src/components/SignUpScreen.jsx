import { User, Hash, Phone, Mail, Building, Lock } from 'lucide-react';

export default function SignUpScreen({ onNavigate }) {
  return (
    <div className="animate-liquid" style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '24px', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h1 style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>Create Account</h1>
        <p style={{ color: 'var(--text-secondary)' }}>Join Astra as an LIC Agent</p>
      </div>

      <div className="glass-panel" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Full Name</label>
          <div style={{ position: 'relative' }}>
            <User size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input type="text" placeholder="John Doe" className="input-glass" style={{ paddingLeft: '44px' }} />
          </div>
        </div>

        <div>
           <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Agent Code</label>
           <div style={{ position: 'relative' }}>
             <Hash size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
             <input type="text" placeholder="e.g. 1234567" className="input-glass" style={{ paddingLeft: '44px' }} />
           </div>
        </div>

        <div>
           <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Phone Number</label>
           <div style={{ position: 'relative' }}>
             <Phone size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
             <input type="tel" placeholder="+91 XXXXX XXXXX" className="input-glass" style={{ paddingLeft: '44px' }} />
           </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Email</label>
          <div style={{ position: 'relative' }}>
            <Mail size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input type="email" placeholder="agent@astra.com" className="input-glass" style={{ paddingLeft: '44px' }} />
          </div>
        </div>

        <div>
           <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>LIC Branch/Office</label>
           <div style={{ position: 'relative' }}>
             <Building size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
             <input type="text" placeholder="Branch Code or Name" className="input-glass" style={{ paddingLeft: '44px' }} />
           </div>
        </div>

        <div>
          <label style={{ display: 'block', marginBottom: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>Password</label>
          <div style={{ position: 'relative' }}>
            <Lock size={18} style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input type="password" placeholder="••••••••" className="input-glass" style={{ paddingLeft: '44px' }} />
          </div>
        </div>

        <button className="btn-primary" style={{ marginTop: '16px' }}>Create Account</button>

        <div style={{ textAlign: 'center', marginTop: '8px', fontSize: '14px' }}>
          <span style={{ color: 'var(--text-secondary)' }}>Already have an account? </span>
          <a href="#" onClick={(e) => { e.preventDefault(); onNavigate('login'); }} style={{ color: 'var(--kitsune-blue)', textDecoration: 'none', fontWeight: 'bold' }}>Log In</a>
        </div>
      </div>
    </div>
  );
}
