
import { useState } from 'react';

import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import LoginForm from './components/LoginForm';

function App() {
 const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className='flex flex-col gap-4 p-4 items-center'>
      <LoginForm/>
      <h1 className='text-3xl font-bold'>Student Registration</h1>
      <StudentForm onSaved={() => setRefreshKey((k) => k + 1)} />    
      <hr />
      <StudentList key={refreshKey} />
      <hr/>
      
    </div>
  );
}

export default App
