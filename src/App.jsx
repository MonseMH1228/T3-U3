//import { useState } from 'react';
//importacion endpoin
import { BrowserRouter, Routes, Route } from 'react-router-dom';
//import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
// import './nysl.css';
import Home from './componets/Home';
import Navbar from './componets/NavBar';
import Schedule  from './componets/Schedule';


// const Banner ={
//   title:"Northside Youth Soccer League"
// };


//function App(){
const App = () => {
  return (
    // <Home/>
    <BrowserRouter>
    <Navbar/>

    <Routes> {/*Rutas de Endpoint*/}
      <Route path="/" element={<Home/>}/>
      <Route path= "/games" element={<Schedule />}/>
    </Routes>
    </BrowserRouter>
  );
};

export default App;
