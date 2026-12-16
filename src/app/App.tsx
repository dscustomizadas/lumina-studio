import { Route, Routes } from 'react-router-dom'
import HomePage from '../routes/HomePage'
import ValidationPage from '../routes/ValidationPage'
import '../styles/app.css'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/validacao" element={<ValidationPage />} />
    </Routes>
  )
}

export default App
