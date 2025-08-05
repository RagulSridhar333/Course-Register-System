import { useState , useEffect} from "react";
import { Link } from "react-router-dom";
import Loader from "./Loader";

const AvailableCourse = () => {
    

   const [courses, setCourses] = useState([]);
   const [loader , setLoader] = useState(true);

  useEffect(() => {
    const availablecourses = async () => {
      try {
        const response = await fetch("http://localhost:8080/courses");
        if (!response.ok) {
          setLoader(true);
          throw new Error("Failed to fetch courses");
        }
        const result = await response.json();
        setCourses(result);
        setLoader(false);
      } catch (error) {
        console.error("Error fetching courses:", error);
        setLoader(true);
      }
    };

    availablecourses(); 
  }, []);


  return (
    <div>
      <h1 className="page-title">Available Courses</h1>


      {
        loader ? <Loader/> :
        <>
           <div className="available-container">
           <table className="course-table">
        <thead>
          <tr>
            <th>Course ID</th>
            <th>Course Name</th>
            <th>Trainer</th>
            <th>Duration (Weeks)</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.courseId}>
              <td>{course.courseId}</td>
              <td>{course.courseName}</td>
              <td>{course.trainer}</td>
              <td>{course.durationInWeeks}</td>
            </tr>
          ))}
        </tbody>
      </table>
      </div>
        </>
      }
   
      <div className="back">
        <Link to="/">Go to home Page</Link>
      </div>  
    </div>
    
  )
}

export default AvailableCourse
