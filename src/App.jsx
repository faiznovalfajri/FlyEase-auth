import React from 'react'
import { Route, Routes } from 'react-router-dom'
import IntroPage from './page/auth/IntroPage'
import LoginPage from './page/auth/LoginPage'
import RegisterPage from './page/auth/RegisterPage'
import HomePage from './page/dashboard/HomePage'

const App = () => {

  const isLogin = localStorage.getItem("isLogin") === "true";

  if (isLogin) {
    return (
      <Routes>
        <Route path='/home' element={<HomePage />} />
      </Routes>
    )
  }

  return (
    <div>
      <Routes>
        <Route path='/' element={<IntroPage />} />
        <Route path='/login' element={<LoginPage />} />
        <Route path='/register' element={<RegisterPage />} />
      </Routes>
    </div>
  )
}

export default App