import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import Layout from "./components/Layout.jsx";
import LoginRegister from "./components/LoginRegister.jsx";
import NewPhoto from "./components/NewPhoto.jsx";
import NoMatch from "./components/NoMatch.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import UserDetail from "./components/UserDetail.jsx";
import UserList from "./components/UserList.jsx";
import UserPhotos from "./components/UserPhotos.jsx";
import { AuthProvider, useAuth } from "./context/AuthContext.jsx";

function Users() {
  return (
    <div>
      <h2>Users</h2>
      <UserList />
    </div>
  );
}

function LoginPage() {
  const { user } = useAuth();

  if (user) {
    return <Navigate to="/users" replace />;
  }

  return <LoginRegister />;
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Navigate to="/users" replace />} />
            <Route path="/login" element={<LoginPage />} />

            <Route
              path="/users"
              element={
                <ProtectedRoute>
                  <Users />
                </ProtectedRoute>
              }
            />

            <Route
              path="/users/:userId"
              element={
                <ProtectedRoute>
                  <UserDetail />
                </ProtectedRoute>
              }
            />

            <Route
              path="/photos/:userId"
              element={
                <ProtectedRoute>
                  <UserPhotos />
                </ProtectedRoute>
              }
            />

            <Route
              path="/newphoto"
              element={
                <ProtectedRoute>
                  <NewPhoto />
                </ProtectedRoute>
              }
            />

            <Route path="*" element={<NoMatch />} />
          </Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}
