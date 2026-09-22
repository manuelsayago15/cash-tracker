//import { useState } from 'react'
//import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from "./components/Header"
import Navbar from "./components/Navbar"
//import AddClientForm from './components/AddClientForm'
import Clients from './components/Clients'
import AddWorkForm from './components/AddWorkForm'
import Home from './components/Home'
import AddClientForm from './components/AddClientForm'
import Building from './components/Building'

function App() {

  return (
    <>
    <BrowserRouter>
      <Header />
      <main className="pt-20 pb-20 md:pb-6">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/works" element={<AddWorkForm />} />
          <Route path="/addClients" element={<AddClientForm />} />
          <Route path="/expenses" element={<Building /> } />
          <Route path="/balance" element={<Building /> } />
          <Route path="/clients" element={<Clients />} />
        </Routes>
      </main>
      <Navbar />
    </BrowserRouter>
    </>
  )
}

export default App
