import './style.css';
import React from 'react';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from 'react-router-dom';

import Home from './pages/home'
import Portfolio from './pages/portfolio'
import Contact from './pages/contact'
import Blog from './pages/blog'

function App() {
  return (
    <Router>
        <Routes>
          <Route exact path='/' element={< Home />}></Route>
          <Route exact path='/portfolio' element={< Portfolio />}></Route>
          <Route exact path='/contact' element={< Contact />}></Route>
          <Route exact path='/blog' element={< Blog />}></Route>
        </Routes>
    </Router>
  );
}

export default App;
