import React from 'react'
import {useNavigate} from 'react-router-dom'
function Login() {
    let navigate = useNavigate()
  return (
    <div>
     name: <input type="text"  />
     password: <input type="password"  />
     <button onClick={()=>navigate("/")} >Login</button>
    </div>
  )
}

export default Login
