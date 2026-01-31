import { FC, ReactElement } from "react";
import { Route, Routes } from "react-router-dom";

import AboutUs from "../pages/AboutUs";
import EvaluationPage from "../pages/EvaluationDashboard";
import FAQPage from "../pages/FAQs";
import HomePage from "../pages/HomePage";
import { SignPage } from "../pages/SignPage";
import SportManagerPage from "../pages/SportManager";
import { routes } from "../routes";

import { SignInForm } from "./account/SignInForm";
import { SignUpForm } from "./account/SignUpForm";

const MainRoutes: FC = (): ReactElement => {
  return (
    <>
      <Routes>
        <Route path={routes.home} element={<HomePage />} />
        <Route path={routes.evaluation} element={<EvaluationPage />} />
        <Route
          path={routes.signIn}
          element={
            <SignPage>
              <SignInForm />
            </SignPage>
          }
        />
        <Route
          path={routes.signUp}
          element={
            <SignPage>
              <SignUpForm />
            </SignPage>
          }
        />
        <Route path={routes.sportScoreData} element={<SportManagerPage />} />
        <Route path={routes.faqs} element={<FAQPage />} />
        <Route path={routes.aboutUs} element={<AboutUs />} />
      </Routes>
    </>
  );
};

export default MainRoutes;
