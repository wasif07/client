import React from 'react'
import { Navbar } from './components/Navbar'
import {Routes, Route, useLocation} from 'react-router-dom';
import {Home} from './pages/Home.jsx';
import {Movies} from './pages/Movies.jsx';
import MovieDetails from './pages/MovieDetails.jsx';
import SeatLayout from './pages/SeatLayout.jsx';
import {Favourite} from './pages/Favourite.jsx';
import MyBookings from './pages/MyBookings';
import {Footer} from './components/Footer.jsx';
import {Toaster} from 'react-hot-toast';
import Layout from './pages/admin/Layout.jsx';
import { Dashboard } from './pages/admin/Dashboard.jsx';
import { AddShows } from './pages/admin/AddShows.jsx';
import { ListShows } from './pages/admin/ListShows.jsx';
import { ListBookings } from './pages/admin/ListBookings.jsx';

const App = () => {

  const isAminRoute = useLocation().pathname.startsWith('/admin');
  return (
    <>
      <Toaster/>
      {!isAminRoute && <Navbar/>}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
        <Route path="/movies/:id/:date" element={<SeatLayout />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/favourite" element={<Favourite />} />
        <Route path='/admin/*' element={<Layout/>}>
          <Route index element={<Dashboard/>}/>
          <Route path="add-shows" element={<AddShows/>}/>
          <Route path="list-shows" element={<ListShows/>}/>
          <Route path="list-bookings" element={<ListBookings/>}/>
        </Route>  
      </Routes>
      {!isAminRoute && <Footer/>}
    </>
  )
}

export default App