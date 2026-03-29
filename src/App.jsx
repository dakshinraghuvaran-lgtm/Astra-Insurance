import { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import SignUpScreen from './components/SignUpScreen';
import AnimatedBackground from './components/AnimatedBackground';

function App() {
  const [currentScreen, setCurrentScreen] = useState('splash');

  const handleSplashFinish = () => {
    setCurrentScreen('login');
  };

  const navigate = (screenName) => {
    setCurrentScreen(screenName);
  };

  return (
    <>
      <AnimatedBackground />
      <div className="app-container">
        {currentScreen === 'splash' && <SplashScreen onFinish={handleSplashFinish} />}
        {currentScreen === 'login' && <LoginScreen onNavigate={navigate} />}
        {currentScreen === 'signup' && <SignUpScreen onNavigate={navigate} />}
      </div>
    </>
  );
}

export default App;
