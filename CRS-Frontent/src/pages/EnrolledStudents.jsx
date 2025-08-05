import { Link } from "react-router-dom";
import { useState , useEffect} from "react";
import Loader from "./Loader";

const EnrolledStudents = () => {
  const [students, setStudents] = useState([]);
  const [loader , setLoader] = useState(true);
    useEffect(() => {
      const enrolledstudenst = async () => {
        try {
          const response = await fetch("http://localhost:8080/courses/enrolled");
          if (!response.ok) {
            setLoader(true);
            throw new Error("Failed to fetch enrolled students");
          }
          const result = await response.json();
          setStudents(result);
          setLoader(false);
        } catch (error) {
          setLoader(true);
          console.error("Error fetching enrolled students:", error);
        }
      };
  
      enrolledstudenst(); 
    }, []);
  
  return (
    <div>
      <h1 className="page-title">Enrolled Students</h1>

      {
        loader ? <Loader/> : 
        <>
          <div className="available-container">
           <table className="course-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email ID</th>
            <th>Course Name</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.emailId}</td>
              <td>{student.courseName}</td>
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

export default EnrolledStudents
