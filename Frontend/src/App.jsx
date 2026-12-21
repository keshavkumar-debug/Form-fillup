import { useState } from 'react';
import RegistrationForm from './components/RegistrationForm';
import './App.css';

function App() {
  const [refresh, setRefresh] = useState(0);
  const handleUserAdded= ()=>{
    setRefresh((prev) => prev + 1);
  }

  return (
    <div className='app'>
      <h1>User Management System</h1>
      <RegistrationForm onUserAdded={handleUserAdded} />
    </div>
  );
}

export default App;