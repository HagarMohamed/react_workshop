import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import { HeroUIProvider } from "@heroui/react";
import LoginPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/SignupPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import PostDetailsPage from "./pages/PostDetailPage.jsx";
import NotificationsPage from "./pages/NotifactionPage.jsx";
import BookmarksPage from "./pages/BookmarksPage.jsx";
import ExplorePage from "./pages/ExplorePage.jsx";

function App() {
  const navigate = useNavigate();

  return (
    
    <HeroUIProvider navigate={navigate}>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
         <Route
        path="/home"
        element={
          <ProtectedRoute>
            <HomePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/explore"
        element={
          <ProtectedRoute>
            <ExplorePage />
          </ProtectedRoute>
        }
      />
        <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
        <Route
          path="/post/:id"
          element={
            <ProtectedRoute>
              <PostDetailsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/notification"
          element={
            <ProtectedRoute>
              <NotificationsPage/>
            </ProtectedRoute>
          }
        />
        <Route
          path="/bookmark"
          element={
            <ProtectedRoute>
              <BookmarksPage/>
            </ProtectedRoute>
          }
        />

      </Routes>
    </HeroUIProvider>
  );
}

export default App;
