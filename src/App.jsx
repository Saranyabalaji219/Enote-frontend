import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";


import Login from "./Components/Login";
import Pages from "./Components/Pages";
import Register from "./Components/Register";
import Welcomepage from "./Components/Welcomepage";

const App =() =>{
  const isLoggedIn = localStorage.getItem("isLoggedIn"); // simple login check

  //  useEffect(()=>{
  //     const userData = sessionStorage.getItem("userData")
  //     const jsnUser = JSON.parse(userData)
  //     if(jsnUser?.id){
  //       window.location.href="/notes"
  //     }
  
  //   },[])

  return (
    <Router>
      <Routes>
        <Route path='/' element={<Welcomepage/>} />
        {/* <Route
          path="/" element={isLoggedIn ? <Navigate to="/notes" /> : <Login />}
        /> */}
        <Route path='/register' element = {<Register/>}/> 

        <Route path="/login" element={<Login/>} />
        <Route
          path="/notes"
          // element={isLoggedIn ? <Pages/> : <Navigate to="/" />}
          element={<Pages/>}
        />
      </Routes>
    </Router>
  );
}

export default App;