import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getPhotosOfUser } from "../api/api.js";
import PhotoCard from "./PhotoCard.jsx";

export default function UserPhotos() {
  const { userId } = useParams();
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPhotos = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getPhotosOfUser(userId);
      setPhotos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchPhotos();
  }, [fetchPhotos]);

  if (loading) return <p>Loading photos...</p>;
  if (error) return <p className="error">{error}</p>;

  return (
    <section>
      <h2>User Photos</h2>

      {photos.length === 0 && <p>No photos available.</p>}

      {photos.map((photo) => (
        <PhotoCard key={photo._id} photo={photo} onCommentAdded={fetchPhotos} />
      ))}

      <Link to={`/users/${userId}`}>Back to user detail</Link>
    </section>
  );
}
