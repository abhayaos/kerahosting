import React from 'react'
import {BrowserRouter, Routes, Route} from 'react-router-dom'
import Navbar from './component/Navbar.jsx'
import Header from './component/Header.jsx'
import Home from './pages/Home.jsx'
import PageNotFound from './pages/PageNotFound.jsx'

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
