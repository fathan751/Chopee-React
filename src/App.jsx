import './App.css'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import ProtectedRoute from './components/ProtectedRoute'
import UserTestimonialsPage from './pages/UserDetailTestimonialsPage'

function App() {


  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<ProtectedRoute><HomePage/></ProtectedRoute>}/>
        <Route path='/login' element={<LoginPage/>}/>
        <Route path='/register' element={<RegisterPage/>}/>
        <Route path='/user-detail-testimonials/:id' element={<UserTestimonialsPage/>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
