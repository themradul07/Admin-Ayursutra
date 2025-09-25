import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard';
import Therapist from './pages/Therapist';
import PatientFeedback from './components/PatientFeedback';
import  Settings  from './pages/Settings';
import Feedback from './pages/Feedback';

const App = () => {
  return (
    <BrowserRouter>

<div className='flex'>

      <Navbar />
      <div className='max-h-screen flex-1  bg-green-50  overflow-y-auto'>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/therapists" element={<Therapist/>} />
        <Route path="/feedback" element={<Feedback />} />
        <Route path="/settings" element={<Settings />} />
      </Routes>
      </div>
</div>



    </BrowserRouter>
  )
}

export default App;