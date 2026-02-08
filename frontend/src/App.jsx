import {Routes, Route, Navigate} from "react-router-dom"
import { Toaster } from "react-hot-toast";
import { useQuery } from "@tanstack/react-query"
import SignupPage from "./pages/auth/SignupPage.jsx";
import SigninPage from "./pages/auth/SigninPage.jsx"
import AuthUpPage from "./pages/auth/AuthUpPage.jsx"
import WorkspacePage from "./pages/home/WorkspacePage.jsx"

import { fetchAuthUser } from "./functions/fetchApi.js"
import AuthInPage from "./pages/auth/AuthInPage.jsx";

function App() {
  const { data: authUser } = useQuery({
    queryKey: ['authUser'],
    queryFn: fetchAuthUser,
  })

  return (
    <>
    <Toaster/>
    <Routes>
      <Route path="/signup" element={!authUser ? <SignupPage /> : <Navigate to="/boards" />} />
      <Route path="/authup" element={!authUser ? <AuthUpPage/> : <Navigate to="/boards"/>}/>
      <Route path="/signin" element={!authUser ? <SigninPage /> : <Navigate to="/boards" />} />
      <Route path="/authin" element={!authUser ? <AuthInPage/> : <Navigate to="/boards"/>}/>
      <Route path="/boards" element={authUser ? <WorkspacePage/> : <SignupPage/>}/>
    </Routes>
    </>
  )
}

export default App
