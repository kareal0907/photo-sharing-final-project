import { Link } from "react-router-dom";

export default function NoMatch() {
  return (
    <section className="card">
      <h2>404 Not Found</h2>
      <Link to="/users">Back to users</Link>
    </section>
  );
}
