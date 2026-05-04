import React from 'react'
import FormHandling from './Components/FormHandling'
import { BrowserRouter,Routes,Route,Link } from 'react-router-dom';
import Home from './Components/Home';
import About from './Components/About';
import Contact from './Components/Contact';
import Navbar from './Components/Navbar';


const App = () => {
  return (
    <div>
      <FormHandling/>
      <BrowserRouter>
      <Navbar/>
        <Routes>
          <Route path = '/' element={<Home/>}/>
          <Route path = '/About' element={<About/>}/>
          <Route path = '/Contact' element={<Contact/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App