import "./App.css";
import "./vite-env.d.ts";
import Test from "./Test";
import { Route, Routes } from "react-router-dom";
import { ConfirmDelete, GradientButton, ButtonCommon } from "./style_components/StyleComponents.ts";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
function App() {

  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const { t } = useTranslation();
  const handleDelete = () => {
    console.log("Item deleted successfully!");
  };
  return (
    <div>
      <div>
        {/* Use t() function to translate button text */}
        <GradientButton>{t("button.hello")}</GradientButton>
        <ButtonCommon onClick={() => setIsDeleteOpen(true)} variant="delete">
          {t("button.delete")}
        </ButtonCommon>
        {/* Example 1: Using contentKey with params for dynamic translation */}
        <ConfirmDelete
          onExcute={handleDelete}
          setIsModalOpen={setIsDeleteOpen}
          isModalOpen={isDeleteOpen}
          contentKey="content.deleteOrders"
          contentParams={{ count: 5 }}
        />

        {/* Example 2: Using plain content (won't translate) */}
        {/* <ConfirmDelete onExcute={handleDelete} setIsModalOpen={setIsDeleteOpen} isModalOpen={isDeleteOpen} content="Delete 5 orders" /> */}
      </div>

      <div className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/test" element={<Test />} />
        </Routes>
      </div>
    </div>
  );
}


export default App;
