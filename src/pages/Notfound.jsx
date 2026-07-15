import { Link } from "react-router-dom";

function Notfound() {
  return (
    <div>
      <h1>404 Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <Link to="/">Back to Dashboard</Link>
    </div>
  );
}

export default Notfound;
