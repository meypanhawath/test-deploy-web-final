import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar/Navbar";
import Home from "./pages/home/Home";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import UserProfile from "./pages/user/UserProfile";
import Support from "./pages/support/Support";
import UserTemplate from "./pages/user/UserTemplate";
import Template from "./pages/template/Template";
import About from "./pages/about/About";
import TestPage from "./pages/Test/TestPage";
import PageNotFound from "./pages/notFoundPage/PageNotFound";
import ProtectedRoute from "./routes/ProtectedRoute";

import UserDashboard from "./pages/dashboard/UserDashboard";
import Draft from "./pages/dashboard/Draft";
import Asset from "./pages/dashboard/Asset";
import SetupTemplate from "./pages/template/SetupTemplate";
// import Editor from "./pages/Editor"; // Uncomment when ready

function App() {
  return (
    <Router>
      <div className="bg-smoke min-h-screen">
        <Navbar />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/register" element={<Register />} />
          <Route path="/templates" element={<Template />} />
          <Route path="/test" element={<TestPage />} />
          <Route path="/about" element={<About />} />
          <Route path="/support" element={<Support />} />

          {/* Protected Routes */}
          <Route
            path="/user/profile"
            element={
              <ProtectedRoute>
                <UserProfile />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/template"
            element={
              <ProtectedRoute>
                <UserTemplate />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/setup/template"
            element={
              <ProtectedRoute>
                <SetupTemplate />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/dashboard"
            element={
              <ProtectedRoute>
                <UserDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/draft"
            element={
              <ProtectedRoute>
                <Draft />
              </ProtectedRoute>
            }
          />
          <Route
            path="/user/asset"
            element={
              <ProtectedRoute>
                <Asset />
              </ProtectedRoute>
            }
          />

          {/* Uncomment when Editor is implemented */}
          {/* 
          <Route
            path="/editor"
            element={
              <ProtectedRoute>
                <Editor />
              </ProtectedRoute>
            }
          />
          */}

          {/* 404 Page */}
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
