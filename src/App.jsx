
import { Routes, Route } from 'react-router-dom'
import './App.css'

import Header from './Components/Header'
import Footer from './Components/Footer'

import Home from './Pages/Home'
import Pnf from './Pages/Pnf'
import Addmovie from './Pages/Addmovie'
import Watchlist from './Pages/Watchlist'
import Editmovie from './Pages/Editmovie'
import Moviedetails from './Pages/Moviedetails'
import { ToastContainer } from 'react-toastify'

function App() {  

  return (
    <>
      <Header />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/movie-details/:id' element={<Moviedetails />} />
        <Route path='/edit-movie/:id' element={<Editmovie />} />
        <Route path='/watchlist' element={<Watchlist />} />
        <Route path='/add-movie' element={<Addmovie />} />
        <Route path='/*' element={<Pnf />} />
      </Routes>
      <ToastContainer position='top-center' theme='light' autoClose="3000"/>

      <Footer />
    </>
  )
}

export default App
