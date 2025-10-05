import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import HomePage from "./components/pages/HomePage";
import AdminDashboard from "./components/pages/AdminDashboard";
import useProducts from "./hooks/useProducts";

export default function App() {
  const { products, add, edit, remove } = useProducts();

  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage products={products} />} />
        <Route
          path="/admin"
          element={
            <AdminDashboard
              products={products}
              addProduct={add}
              editProduct={edit}
              deleteProduct={remove}
            />
          }
        />
      </Routes>
    </Router>
  );
}