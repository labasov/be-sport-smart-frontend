import { Grid } from "@mui/material";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import { FC, ReactElement } from "react";
import { useLocation } from "react-router-dom";

import { routes } from "../routes";

import { AuthProvider } from "./common/AuthProvider";
import { MainNav } from "./common/MainNav";
import MainRoutes from "./MainRoutes";

import "../styles/global.css";

const fullScreenPages: string[] = [routes.signIn, routes.signUp];

const MainLayout: FC = (): ReactElement => {
  const { pathname } = useLocation();
  const fullScreenPage = () =>
    fullScreenPages.find((page) => page === pathname);

  if (fullScreenPage()) {
    return (
      <AuthProvider>
        <MainRoutes />
      </AuthProvider>
    );
  }

  return (
    <AuthProvider>
      <Box
        sx={
          {
            // paddingTop: "64px",
          }
        }
      >
        <MainNav />
        <Grid
          container
          spacing={0}
          direction="column"
          alignItems="center"
          justifyContent="center"
          sx={{
            // paddingTop: "64px", // Отступ, чтобы контент не залезал под хедер
            minHeight: "calc(100vh - 65px)", // Учитываем высоту хедера
            backgroundImage: `linear-gradient(
      7deg,
      rgba(255, 255, 255, 0.85) 10%,
      rgba(255, 255, 255, 0.8465) 17.25%,
      rgba(255, 255, 255, 0.8361) 24.5%,
      rgba(255, 255, 255, 0.8187) 31.75%,
      rgba(255, 255, 255, 0.7944) 39%,
      rgba(255, 255, 255, 0.7632) 46.25%,
      rgba(255, 255, 255, 0.725) 53.5%,
      rgba(255, 255, 255, 0.6868) 60.75%,
      rgba(255, 255, 255, 0.6556) 68%,
      rgba(255, 255, 255, 0.6312) 75.25%,
      rgba(255, 255, 255, 0.6139) 82.5%,
      rgba(255, 255, 255, 0.6035) 89.75%,
      rgba(255, 255, 255, 0.6) 97%
    ), url(/assets/bss-bg-image.webp)`,
            backgroundAttachment: "fixed",
            backgroundSize: "cover",
            backgroundPosition: "center top 65px", // Фон начнется после хедера
            backgroundRepeat: "no-repeat",
          }}
        >
          <Container maxWidth="xl">
            <MainRoutes />
          </Container>
        </Grid>
      </Box>
    </AuthProvider>
  );
};

export default MainLayout;
