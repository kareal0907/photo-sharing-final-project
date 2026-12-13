import { useState } from "react";
import { Link } from "react-router-dom";
import { addComment, imageUrl } from "../api/api.js";

export default function PhotoCard({ photo, onCommentAdded }) {
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    if (!comment.trim()) return;

    try {
      await addComment(photo._id, comment);
      setComment("");
      onCommentAdded();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <article className="photo-card">
      <img className="photo-image" src={imageUrl(photo.file_name)} alt={photo.file_name} />
      <p>Created: {new Date(photo.date_time).toLocaleString()}</p>

      <h3>Comments</h3>

      {photo.comments.map((item) => (
        <div className="comment" key={item._id}>
          <Link to={`/users/${item.user._id}`}>
            {item.user.first_name} {item.user.last_name}
          </Link>
          <span>: {item.comment}</span>
          <small>{new Date(item.date_time).toLocaleString()}</small>
        </div>
      ))}

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input value={comment} onChange={(event) => setComment(event.target.value)} placeholder="Write a comment" />
        <button type="submit">Comment</button>
      </form>
    </article>
  );
}
