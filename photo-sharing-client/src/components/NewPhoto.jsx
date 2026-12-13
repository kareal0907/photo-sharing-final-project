import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { uploadPhoto } from "../api/api.js";

export default function NewPhoto() {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();

    if (!file) {
      setError("Please choose a photo");
      return;
    }

    try {
      setSaving(true);
      await uploadPhoto(file);
      navigate("/users");
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="card">
      <h2>Add Photo</h2>
      {error && <p className="error">{error}</p>}

      <form onSubmit={handleSubmit}>
        <input type="file" accept="image/*" onChange={(event) => setFile(event.target.files[0])} />
        <button type="submit" disabled={saving}>
          {saving ? "Uploading..." : "Upload"}
        </button>
      </form>
    </section>
  );
}
