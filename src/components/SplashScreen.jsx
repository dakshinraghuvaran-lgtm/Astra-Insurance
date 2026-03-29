import { useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';

export default function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 2500); // Wait for the 2 second animation + small delay

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="animate-liquid glass-panel" style={{ padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
        <ShieldCheck size={64} style={{ color: 'var(--kitsune-blue)' }} />
        <h1 style={{ fontSize: '28px', fontWeight: 'bold', letterSpacing: '1px' }}>Astra</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '14px' }}>Protecting Your Future</p>
      </div>
    </div>
  );
}
