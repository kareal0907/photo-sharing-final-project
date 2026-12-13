import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getUser } from "../api/api.js";

export default function UserDetail() {
  const { userId } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getUser(userId)
      .then(setUser)
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [userId]);

  if (loading) return <p>Loading user...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <article className="card">
      <h2>{user.first_name} {user.last_name}</h2>
      <p><strong>Location:</strong> {user.location}</p>
      <p><strong>Occupation:</strong> {user.occupation}</p>
      <p><strong>Description:</strong> {user.description}</p>
      <Link to={`/photos/${user._id}`}>Photos of this user</Link>
    </article>
  );
}
