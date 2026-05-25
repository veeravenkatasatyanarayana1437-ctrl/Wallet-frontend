import { Box } from "@mui/material";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import Sidebar from "./Sidebar";
import BottomNav from "./BottomNav";
import { DRAWER_WIDTH } from "./Sidebar";

export default function AppShell() {
  return (
    <Box sx={{ display: "flex", minHeight: "100vh", bgcolor: "#F4F6FB" }}>
      <Sidebar />
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          minWidth: 0,
          ml: { md: `${DRAWER_WIDTH}px` },
          display: "flex",
          flexDirection: "column",
          transition: "margin 0.25s ease",
        }}
      >
        <Header />
        <Box
          sx={{
            flexGrow: 1,
            mt: "64px",
            mb: { xs: "60px", md: 0 },
            p: { xs: 2, md: 3 },
            overflowY: "auto",
          }}
        >
          <Outlet />
        </Box>
      </Box>
      <BottomNav />
    </Box>
  );
}
