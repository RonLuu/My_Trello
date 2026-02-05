import {Routes, Route, Navigate} from "react-router-dom"
import LoginPage from "./pages/auth/LoginPage.jsx"
import AuthPage from "./pages/auth/AuthPage.jsx"
import WorkspacePage from "./pages/home/WorkspacePage.jsx"
import Example from "./Example.jsx"
function App() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage/>}/>
      <Route path="/auth" element={<AuthPage/>}/>
      <Route path="/workspace" element={<WorkspacePage/>}/>
      <Route path="/example" element={<Example/>}/>
    </Routes>
  )
}

export default App
