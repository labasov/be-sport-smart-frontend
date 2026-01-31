import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import IconButton from "@mui/material/IconButton";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Tooltip from "@mui/material/Tooltip";
import { List as ListIcon } from "@phosphor-icons/react/dist/ssr/List";
import * as React from "react";
import { Link as RouterLink } from "react-router-dom";

import { routes } from "../../routes";
import UserActionButton from "../account/UserActionButton";
import { DynamicLogo } from "../core/Logo";

export function MainNav(): React.JSX.Element {
  const [openNav, setOpenNav] = React.useState<boolean>(false);

  const toggleDrawer = (open: boolean) => () => {
    setOpenNav(open);
  };

  const menuItems = [
    { title: "Assessment", link: "/evaluation" },
    { title: "About us", link: "/about-us" },
    { title: "FAQs", link: "/faqs" },
  ];

  return (
    <>
      <Box
        component="header"
        sx={{
          borderBottom: "1px solid var(--mui-palette-divider)",
          backgroundColor: "var(--mui-palette-background-paper)",
          position: "sticky",
          top: 0,
          zIndex: "var(--mui-zIndex-appBar)",
        }}
      >
        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: "center",
            justifyContent: "space-between",
            minHeight: "64px",
            px: 2,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "50px",
            }}
          >
            <Stack sx={{ alignItems: "center" }} direction="row" spacing={2}>
              {/* Лого */}
              <Tooltip title="Go home">
                <Box
                  component={RouterLink}
                  to={routes.home}
                  sx={{
                    display: "inline-block",
                    fontSize: 0,
                    textDecoration: "none",
                  }}
                >
                  <DynamicLogo
                    colorDark="light"
                    colorLight="dark"
                    height={50}
                    width={50}
                  />
                </Box>
              </Tooltip>
            </Stack>

            {/* Десктопное меню */}
            <Stack
              direction="row"
              spacing={2}
              sx={{
                alignItems: "center",
                display: { xs: "none", md: "flex" },
                "& a": {
                  textDecoration: "none",
                  color: "var(--mui-palette-text-primary)",
                  fontWeight: 500,
                  fontSize: "1rem",
                  "&:hover": {
                    color: "#d7b162",
                    textDecoration: "underline",
                  },
                },
              }}
            >
              {menuItems.map((item) => (
                <Tooltip key={item.title} title={item.title}>
                  <a href={item.link}>{item.title}</a>
                </Tooltip>
              ))}
            </Stack>
          </div>

          {/* Кнопка пользователя и мобильного меню */}
          <Stack sx={{ alignItems: "center" }} direction="row" spacing={2}>
            <UserActionButton />
            <IconButton
              onClick={toggleDrawer(true)}
              sx={{ display: { xs: "flex", md: "none" } }}
            >
              <ListIcon />
            </IconButton>
          </Stack>
        </Stack>
      </Box>

      {/* Мобильное меню */}
      <Drawer
        anchor="left"
        open={openNav}
        onClose={toggleDrawer(false)}
        sx={{
          "& .MuiDrawer-paper": {
            backgroundColor: "var(--mui-palette-background-paper)",
            width: "280px", // Ширина меню
            padding: "50px 10px",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
          },
        }}
      >
        <Box
          role="presentation"
          onClick={toggleDrawer(false)}
          onKeyDown={toggleDrawer(false)}
        >
          <List sx={{ padding: "0" }}>
            {menuItems.map((item) => (
              <ListItem key={item.title} disablePadding>
                <ListItemButton
                  component={RouterLink}
                  to={item.link}
                  sx={{
                    borderRadius: "8px",
                    margin: "5px 10px",
                    "&:hover": {
                      backgroundColor: "var(--mui-palette-primary-light)",
                    },
                  }}
                >
                  <ListItemText
                    primary={item.title}
                    sx={{
                      textAlign: "center",
                      fontWeight: 500,
                      fontSize: "1.1rem",
                      color: "var(--mui-palette-text-primary)",
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>
    </>
  );
}
