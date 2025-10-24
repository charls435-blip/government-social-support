import { Route, Routes } from "react-router-dom";
import { HomePage } from "./Home";
import { GuardedSubmittedPage } from "@/shared/guards";

export const Routing = () => (
  <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/submitted" element={<GuardedSubmittedPage />} />
  </Routes>
);
