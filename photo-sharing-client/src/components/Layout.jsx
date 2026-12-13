import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

export default function Layout() {
  const { user, logout } = useAuth();

  async function handleLogout() {
    try {
      await logout();
      window.location.href = "/login";
    } catch (error) {
      window.alert(error.message);
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Photo Sharing App</h1>

        {user ? (
          <>
            <span>Hi {user.first_name}</span>
            <nav>
              <Link to="/users">Users</Link>
              <Link to="/newphoto">Add Photo</Link>
              <button onClick={handleLogout}>Logout</button>
            </nav>
          </>
        ) : (
          <nav>
            <Link to="/login">Login</Link>
          </nav>
        )}
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
