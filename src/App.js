import {Routes, Route, useParams} from "react-router-dom"
import Home from "./Components/Home"
import DoctorProfile from "./Components/DoctorProfile"
import BookAppointment from "./Components/BookAppointment"
import './App.css';

function App() { 

  const DoctorProfileWithParams =()=>{
    const {id} = useParams();
    return < DoctorProfile id={parseInt(id)} />
  }
  return (
    <>
    <Routes>
       <Route path="/" element={<Home/>}></Route>
       <Route path="/DoctorProfile/:id" element={<DoctorProfileWithParams/>} ></Route>
       <Route path="/BookAppointment" element={<BookAppointment/>} ></Route>
        
        </Routes>
     </>
  )
}


export default App;

