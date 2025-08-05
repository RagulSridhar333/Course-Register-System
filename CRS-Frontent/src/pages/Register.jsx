import { useState, useEffect } from "react";
import { Link } from "react-router-dom";


const Register = () => {

   const [courses, setCourses] = useState([]);

  useEffect(() => {
    const availablecourses = async () => {
      try {
        const response = await fetch("http://localhost:8080/courses");
        if (!response.ok) {
          throw new Error("Failed to fetch courses");
        }
        const result = await response.json();
        setCourses(result);
      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    availablecourses(); 
  }, []);


  return (
    <div>
       <h1 className="page-title">Enroll Course</h1>
      <div className="register-container">
        <form action="http://localhost:8080/courses/register" method="POST">
          <div className="form-group">
            <label htmlFor="name">Enter Your Name</label>
            <input type="text" id="name" name="name" required />
          </div>

          <div className="form-group">
            <label htmlFor="email">Enter Your Email ID</label>
            <input type="email" id="email" name="emailId" required />
          </div>

          <div className="form-group">
            <label htmlFor="courseName">Enter Course Name</label>
            <select name="courseName" id="courseName">
              {
                courses.map((course)=>(
                   <option key={course.courseName} value={course.courseName}>{course.courseName}</option>
  
                ))
              }
            </select>
          </div>

          <button type="submit">SUBMIT</button>
        </form>
      </div>

      <div className="back">
        <Link to="/">Go to Home Page</Link>
      </div>
    </div>
  )
}

export default Register
