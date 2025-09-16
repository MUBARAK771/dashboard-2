
import {BrowserRouter as Router, Routes, Route } from 'react-router'
import './App.css'
import Form from './Form'
import VerifyOTP from './VerifyOTP'
import Hompage from './Hompage'

function App() {
  return (
    <>
      <Router>
        <Routes>
          <Route path="/" element={<Form />} />
          <Route path="/homepage" element={<Hompage />} />
          <Route path="/verify-otp" element={<VerifyOTP />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </Router>
    </>
  );
}

export default App
