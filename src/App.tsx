//import { useState } from 'react'
//import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from "./components/Header"
import Navbar from "./components/Navbar"
//import AddClientForm from './components/AddClientForm'
import Clients from './components/Clients'
import AddWorkForm from './components/AddWorkForm'

function App() {

  return (
    <>
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<h1>Home</h1>} />
        <Route path="/works" element={<AddWorkForm />} />
        <Route path="/expenses" />
        <Route path="/balance" />
        <Route path="/clients" element={<Clients />} />
      </Routes>
      <Navbar />
    </BrowserRouter>
    </>
  )
}

export default App
