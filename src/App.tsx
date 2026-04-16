import { useState } from 'react'
import './App.css'
import LoginPage from './components/LoginPage'
import Dashboard from './components/Dashboard'

interface User {
  email: string;
  isPremium: boolean;
}

function App() {
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (userInfo: User) => {
    setUser(userInfo);
  };

  const handleLogout = () => {
    setUser(null);
  };

  const setPremium = (status: boolean) => {
    if (user) {
      setUser({ ...user, isPremium: status });
    }
  };

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  return (
    <Dashboard 
      userEmail={user.email} 
      isPremiumUser={user.isPremium} 
      onLogout={handleLogout} 
      onSubscriptionComplete={() => setPremium(true)}
    />
  );
}

export default App;
