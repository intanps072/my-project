import React from "react";
import Home from './pages/Home'
import Menu from './pages/Menu'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import Cart from './pages/Cart'
import AddressForm from './pages/AddressForm'
import Myorders from './pages/Myorders'
import Footer from './components/Footer'
import Header from './components/Header'
import HeroSection from "./HeroSection";

const App = () => {
  return (
    <main className='overflow-x-hidden text-textcolor'>
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        {/* <Route path='/menu' element={<Menu/>}/> */}
        <Route path='/Blog' element={<Blog/>}/>
        <Route path='/Contact' element={<Contact/>}/>
        <Route path='/Cart' element={<Cart/>}/>
        <Route path='/AddressForm' element={<AddressForm/>}/>
        <Route path='/Myorders' element={<Myorders/>}/>
        <Route path='/HeroSection' element={<HeroSection/>}/>
      </Routes>
      <Footer/>
    </main>
  )
}

export default App