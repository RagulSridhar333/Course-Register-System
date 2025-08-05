import { Link } from "react-router-dom";
import NotFoundImage from '../assets/404page.avif';
const PageNotFound = () => {
  return (
    <div style={{ textAlign: 'center', padding: '40px' }}>
      <img 
        src={NotFoundImage} 
        alt="404 Page Not Found" 
        style={{ maxWidth: '80%', height : "400px" }} 
      />
      <h2>Oops! Page not found.</h2>
      <div className="back">
        <Link to="/">Go to home Page</Link>
      </div> 
    </div>
  );
};

export default PageNotFound;
