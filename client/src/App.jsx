import { BrowserRouter, Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
import Ride from "./pages/Ride";
import Marketplace from "./pages/Marketplace";
import Profile from "./pages/Profile";

function App() {
  return (
    <BrowserRouter>
      <Routes>
  {/* Public */}
  <Route path="/" element={<Login />} />
  <Route path="/signup" element={<Signup />} />

  {/* Protected */}
  <Route path="/home" element={
    <ProtectedRoute><Home /></ProtectedRoute>
  } />

  <Route path="/ride" element={
    <ProtectedRoute><Ride /></ProtectedRoute>
  } />


  <Route path="/marketplace" element={
    <ProtectedRoute><Marketplace /></ProtectedRoute>
  } />

  <Route path="/profile" element={
    <ProtectedRoute><Profile /></ProtectedRoute>
  } />
</Routes>
    </BrowserRouter>
  );
}

export default App;