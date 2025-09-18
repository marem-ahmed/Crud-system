import React from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./app/components/Home";
import Crud from "./app/components/Crud";
import MainLayout from "./app/components/Layouts/MainLayout";


const AppRoutes = () => {
  return (
    <Routes>
            <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/crud" element={<Crud />} />
      </Route>

    </Routes>
  );
};

export default AppRoutes;
