import { Paper, BottomNavigation, BottomNavigationAction } from "@mui/material";
import { LayoutDashboard, Receipt, Zap, Users, UserCircle } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", icon: LayoutDashboard, path: "/dashboard" },
  { label: "History", icon: Receipt, path: "/transactions" },
  { label: "Bills", icon: Zap, path: "/bbps" },
  { label: "Contacts", icon: Users, path: "/beneficiaries" },
  { label: "Profile", icon: UserCircle, path: "/profile" },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const currentIndex = navItems.findIndex((item) => pathname.startsWith(item.path));

  return (
    <Paper
      elevation={0}
      sx={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 1200,
        display: { xs: "block", md: "none" },
        bgcolor: "#FFFFFF",
        borderTop: "1px solid rgba(0,0,0,0.08)",
        borderRadius: 0,
      }}
    >
      <BottomNavigation
        value={currentIndex}
        onChange={(_, val) => navigate(navItems[val].path)}
        sx={{ background: "transparent", height: 60 }}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <BottomNavigationAction
              key={item.label}
              label={item.label}
              icon={<Icon size={19} />}
              sx={{
                color: "#94A3B8",
                "&.Mui-selected": { color: "#0D9488" },
                minWidth: 0,
                padding: "6px 0",
                "& .MuiBottomNavigationAction-label": {
                  fontSize: "0.6rem",
                  fontWeight: 600,
                  fontFamily: "'Inter', sans-serif",
                  mt: 0.25,
                },
                "& .MuiBottomNavigationAction-label.Mui-selected": { fontSize: "0.6rem" },
              }}
            />
          );
        })}
      </BottomNavigation>
    </Paper>
  );
}
