import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css'
import Home from "./pages/Home";
import Register from "./pages/Register";
import AvailableCourse from "./pages/AvailableCourse";
import EnrolledStudents from "./pages/EnrolledStudents";
import Header from "./pages/Header";
import Footer from "./pages/Footer";
import PageNotFound from "./pages/Pagenotfound";

function App() {
 

  return (
    <>
    <BrowserRouter>
     <Header/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/Registercourse" element={<Register/>}/>
      <Route path="/Availablecourse" element={<AvailableCourse/>}/>
      <Route path="/Enrolledstudents" element={<EnrolledStudents/>}/>
       <Route path="*" element={<PageNotFound />} />
    </Routes>
    <Footer/>
    </BrowserRouter>
    </>
  )
}

export default App
