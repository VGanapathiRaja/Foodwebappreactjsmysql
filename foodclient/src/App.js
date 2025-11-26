import './App.css';
import Aboutpage from './Components/Aboutpages/Aboutpage';
import Book from './Components/Book/booktable';
import Contactpage from './Components/Conatctpage/Contactpage';
import Footer from './Components/Footer/Footer';
import Header from './Components/Header/Header';
import Home from './Components/Homepage/Home';
import Menuspage from './Components/Menupages/Menuspage';
import { Routes,Route } from 'react-router-dom';
function App() {
  return (
    <>
    <Header/>
        <Routes>
              <Route path='/' element={  <Home/> } />
              <Route path='/about' element={ <Aboutpage/> } />
              <Route path='/menu' element={ <Menuspage/> } />
              <Route path='/contact' element={ <Contactpage/> } />
        </Routes>
    <Footer/>    
    </>
  );
}

export default App;
