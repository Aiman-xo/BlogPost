// import { useState } from 'react'
import InputBlog from './InputBlog'
import ShowTitles from './showTitles'
import ShowContent from './showContent'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

import './App.css'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
      <BrowserRouter>
        <nav className='navbar navbar text-light mb-5 p-3 rounded' style={{
          backgroundColor: 'teal'
        }}>
          <div>
            <Link to={'/'} className='navbar-brand text-light'>Blog Post</Link>
          </div>
          <div className='d-flex'>
            <Link to={'/'} className='nav-link me-3'>Home</Link>

            <Link to={'/titles'} className='nav-link'>Blog</Link>
          </div>


        </nav>


        <Routes>
          <Route path='/' element={<InputBlog />}></Route>
          <Route path='/titles' element={<ShowTitles />}></Route>
          <Route path='/blogs/:id/:title/:blog' element={<ShowContent />}></Route>

        </Routes>

      </BrowserRouter>

    </>
  )
}

export default App
