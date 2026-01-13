import React from 'react'
import Nav from './components/Nav'
import Home from './Pages/Home'
import { Route, Routes } from 'react-router-dom'
import About from './Pages/About'
import Contact  from './Pages/Contact'
import Cources from './Pages/Cources'
import Cohort2 from './Pages/Cohort2'
import AllCources from './Pages/AllCources'
import CourseDetail from './Pages/CourseDetail'


const App = () => {
  return (
    <div>
    <Nav/>
   
<Routes>
<Route path='/' element={<Home/>}/>
<Route path='/about' element={<About/>}/>
<Route path='/contact' element={<Contact/>}/>
<Route path='/cources' element={<Cources/>}/>
<Route path='/cources/:id' element={<AllCources/>}/>
<Route path='/cources/:id/detail' element={<CourseDetail/>}/>


</Routes>


    </div>
  )
}

export default App