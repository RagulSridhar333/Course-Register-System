import { Link } from "react-router-dom";


const Home = () => {
  return (
    <div className='container'> 
        <div className="body">
           <Link to="/Registercourse">Register Course</Link>
           <Link to="/Availablecourse">Available course</Link>
           <Link to="/Enrolledstudents">Enrolled students</Link>
        </div>
    </div>
  )
}

export default Home
