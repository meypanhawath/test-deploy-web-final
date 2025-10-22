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
// import TestPage from "./pages/Test/TestPage";
import PageNotFound from "./pages/notFoundPage/PageNotFound";
import ProtectedRoute from "./routes/ProtectedRoute";
import UserDashboard from "./pages/dashboard/UserDashboard";
import Draft from "./pages/dashboard/Draft";
import Asset from "./pages/dashboard/Asset";
import SetupTemplate from "./pages/template/SetupTemplate";
import PortfolioEditor from "./pages/template/PortfolioEditor";
import Template1 from "./components/templatePortfolio/Template1";

// Import PortfolioProvider
import { PortfolioProvider } from "./contexts/PortfolioContext";
import StaticPortfolio from "./components/templatePortfolio/StaticPortfolio";

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-300">
        <Navbar />
        <PortfolioProvider>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/auth/login" element={<Login />} />
            <Route path="/auth/register" element={<Register />} />
            <Route path="/templates" element={<Template />} />
            {/* <Route path="/test" element={<TestPage />} /> */}
            <Route path="/about" element={<About />} />
            <Route path="/support" element={<Support />} />
            <Route path="/template/1" element={<Template1 />} />
            <Route path="/myPortfolio" element={<StaticPortfolio />} />

            {/* Protected routes */}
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

            {/* Portfolio Editor (protected) */}
            <Route
              path="/editor"
              element={
                <ProtectedRoute>
                  <PortfolioEditor />
                </ProtectedRoute>
              }
            />

            {/* Protect setup template */}
            <Route
              path="/user/setup/template"
              element={
                <ProtectedRoute>
                  <SetupTemplate />
                </ProtectedRoute>
              }
            />

            {/* Protect UserDashboard */}
            <Route
              path="/user/dashboard"
              element={
                <ProtectedRoute>
                  <UserDashboard />
                </ProtectedRoute>
              }
            />

            {/* Protect Draft */}
            <Route
              path="/user/draft"
              element={
                <ProtectedRoute>
                  <Draft />
                </ProtectedRoute>
              }
            />

            {/* Protect Asset */}
            <Route
              path="/user/asset"
              element={
                <ProtectedRoute>
                  <Asset />
                </ProtectedRoute>
              }
            />

            {/* Catch all unknown routes */}
            <Route path="*" element={<PageNotFound />} />
          </Routes>
        </PortfolioProvider>
      </div>
    </Router>
  );
}

export default App;