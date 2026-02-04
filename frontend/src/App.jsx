import {Routes, Route, Navigate} from "react-router-dom"
import LoginPage from "./pages/auth/LoginPage.jsx"
import AuthPage from "./pages/auth/AuthPage.jsx"
function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/auth" element={<AuthPage/>}/>
      
    </Routes>
  )
}

export default App
