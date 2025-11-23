import "./App.css";
import "./vite-env.d.ts";
import DemoAndDocs from "./DemoAndDocs.tsx";
import { Route, Routes } from "react-router-dom";
import { ConfirmDelete, GradientButton, ButtonCommon } from "./style_components/StyleComponents.ts";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {ToastContainer }from "./style_components/StyleComponents.ts";
function AppContent() {
  const { t } = useTranslation();

  return (
    <div>
      <div className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/test" element={<DemoAndDocs />} />
        </Routes>
      </div>

    </div>
  );
}

function App() {
  return (
    <div className="App">
      <AppContent />
      <ToastContainer />
    </div>
  );
}
export default App;
