import React from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';

const root = ReactDOM.createRoot(document.getElementById("root"))
function Navbar()
{
  return (
    <nav className='nav_bar'>
      <h1>PERFUME</h1>
      <p className="nav_bar_p">
        <a href="#">HOME</a>
        <a href="#">PRODUCT</a>
        <a href="#">ABOUT</a>
        <a href="#">CONTACT</a>
      </p>
    </nav>
  )
}

root.render(<div>
<Navbar></Navbar>
</div>)