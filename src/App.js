import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import ProductList from "./components/ProductList";
import Profile from "./components/Profile";
import Sidebar from "./components/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
      <Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <ProductList />
      </div>
    </ProtectedRoute>
  }
/>

<Route
  path="/profile"
  element={
    <ProtectedRoute>
      <div style={{ display: "flex" }}>
        <Sidebar />
        <Profile />
      </div>
    </ProtectedRoute>
  }
/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;