import React, {useState} from 'react'
import Home  from './components/Home'
import About from './components/About'
import Profile from './components/Profile'
import {Link , Routes , Route} from 'react-router-dom'
import Navbar from './components/Navbar'
import Layout from './components/Layout'
import Photos from './components/Photos'
import Reel from './components/Reel'
import Login from './components/Login'
 //React router dom - used to maintain browser 
// navigation history and on page reload facility


// function App() {
//   let [page,setPage] = useState("home")
  

//   return (
//     <div>
//       <h1>My Website</h1>
//       <button onClick={()=>setPage("home")}>Home</button>
//       <button onClick={()=>setPage("about")}>About</button>  
//       <button onClick={()=>setPage("profile")}>Profile</button>  
//       {page == "home" ? <Home/> : page == "about" ? <About/> : <Profile/>}

//     </div>
//   )
// }

// export default App
function App() {
  let [page,setPage] = useState("home")
  //fot attaching links we use link tags
  // 1 - make your App componets inside BrowserRouter
  return (
    <>    
        <Routes>
          <Route path="/login" element={<Login/>} />
          <Route path="/" element={<Layout/>} >
            
            <Route path="/home" element={<Home/>} />
            <Route path="/about" element={<About/>} />
            <Route path="/profile/:username" element={<Profile/>} >
              <Route path='photos' element={<Photos/>} />
              <Route path='reels' element={<Reel/>} />
            </Route>
          </Route>
        </Routes>
    </>
  )
}

export default App
