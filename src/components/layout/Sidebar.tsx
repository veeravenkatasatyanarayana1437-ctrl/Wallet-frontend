import { useState } from "react";
import {
  Drawer, List, ListItemButton, ListItemIcon, ListItemText,
  Box, Typography, Avatar, Tooltip, Divider,
} from "@mui/material";
import {
  LayoutDashboard, Receipt, Zap, Users, UserCircle,
  LogOut, Wallet2, ChevronLeft, ChevronRight,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import useAppStore from "../../store/useAppStore";

const NAV = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/dashboard" },
  { label: "Transactions", icon: Receipt, path: "/transactions" },
  { label: "Pay Bills", icon: Zap, path: "/bbps" },
  { label: "Beneficiaries", icon: Users, path: "/beneficiaries" },
  { label: "Profile", icon: UserCircle, path: "/profile" },
];

const FULL_W = 252;
const MINI_W = 72;

export const DRAWER_WIDTH = FULL_W;

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user, logout } = useAppStore();
  const W = collapsed ? MINI_W : FULL_W;

  const initials = user
    ? `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase()
    : "U";

  return (
    <Drawer
      variant="permanent"
      sx={{
        display: { xs: "none", md: "block" },
        width: W,
        flexShrink: 0,
        transition: "width 0.25s ease",
        "& .MuiDrawer-paper": {
          width: W,
          background: "#FFFFFF",
          borderRight: "1px solid rgba(0,0,0,0.08)",
          boxSizing: "border-box",
          overflowX: "hidden",
          transition: "width 0.25s ease",
          display: "flex",
          flexDirection: "column",
        },
      }}
    >
      {/* Brand */}
      <Box
        sx={{
          px: collapsed ? 0 : 2.5,
          py: 2.5,
          display: "flex",
          alignItems: "center",
          justifyContent: collapsed ? "center" : "space-between",
          borderBottom: "1px solid rgba(0,0,0,0.07)",
          minHeight: 72,
        }}
      >
        {!collapsed && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, overflow: "hidden" }}>
            <Box
              sx={{
                width: 36,
                height: 36,
                borderRadius: "10px",
                background: "linear-gradient(135deg, #0F766E, #0D9488)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                boxShadow: "0 4px 12px rgba(13,148,136,0.3)",
              }}
            >
              <Wallet2 size={18} color="#fff" />
            </Box>
            <Box>
              <Typography
                sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1rem", color: "#0F172A", lineHeight: 1.1, letterSpacing: "-0.01em" }}
              >
                DigiWallet
              </Typography>
              <Typography sx={{ fontSize: "0.6rem", color: "#94A3B8", letterSpacing: "0.06em" }}>
                DIGITAL PAYMENTS
              </Typography>
            </Box>
          </Box>
        )}
        {collapsed && (
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: "10px",
              background: "linear-gradient(135deg, #0F766E, #0D9488)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 4px 12px rgba(13,148,136,0.3)",
            }}
          >
            <Wallet2 size={18} color="#fff" />
          </Box>
        )}
        <Box
          onClick={() => setCollapsed((p) => !p)}
          sx={{
            display: { xs: "none", lg: "flex" },
            width: 24,
            height: 24,
            borderRadius: "50%",
            bgcolor: "rgba(0,0,0,0.05)",
            border: "1px solid rgba(0,0,0,0.1)",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            flexShrink: 0,
            ml: collapsed ? 0 : 1,
            mt: collapsed ? 2 : 0,
            "&:hover": { bgcolor: "rgba(13,148,136,0.08)", borderColor: "rgba(13,148,136,0.3)" },
            transition: "all 0.2s",
          }}
        >
          {collapsed ? <ChevronRight size={13} color="#0D9488" /> : <ChevronLeft size={13} color="#0D9488" />}
        </Box>
      </Box>

      {/* User strip */}
      {!collapsed && (
        <Box sx={{ px: 2.5, py: 1.5, borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                background: "linear-gradient(135deg, #0F766E, #0D9488)",
                fontSize: "0.8rem",
                fontWeight: 700,
                flexShrink: 0,
              }}
            >
              {initials}
            </Avatar>
            <Box sx={{ minWidth: 0 }}>
              <Typography sx={{ fontSize: "0.8125rem", fontWeight: 700, color: "#0F172A", lineHeight: 1.2 }} noWrap>
                {user?.firstName ? `${user.firstName} ${user.lastName ?? ""}`.trim() : "User"}
              </Typography>
              <Typography sx={{ fontSize: "0.67rem", color: "#94A3B8" }} noWrap>
                {user?.mobileNo ?? "Wallet Member"}
              </Typography>
            </Box>
          </Box>
        </Box>
      )}

      {/* Nav section label */}
      {!collapsed && (
        <Box sx={{ px: 2.5, pt: 2, pb: 0.5 }}>
          <Typography
            sx={{ fontSize: "0.58rem", color: "#94A3B8", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase" }}
          >
            MAIN MENU
          </Typography>
        </Box>
      )}

      {/* Nav items */}
      <List sx={{ px: 1.5, flexGrow: 1, pt: collapsed ? 2 : 1 }}>
        {NAV.map((item) => {
          const active = pathname === item.path || (item.path !== "/dashboard" && pathname.startsWith(item.path));
          const Icon = item.icon;
          return (
            <Tooltip
              key={item.label}
              title={collapsed ? item.label : ""}
              placement="right"
              arrow
            >
              <ListItemButton
                onClick={() => navigate(item.path)}
                sx={{
                  borderRadius: "10px",
                  mb: 0.5,
                  px: collapsed ? 0 : 1.5,
                  py: 1,
                  justifyContent: collapsed ? "center" : "flex-start",
                  minHeight: 44,
                  bgcolor: active ? "rgba(13,148,136,0.07)" : "transparent",
                  borderLeft: active ? "3px solid #0D9488" : "3px solid transparent",
                  color: active ? "#0F766E" : "#64748B",
                  "&:hover": {
                    bgcolor: active ? "rgba(13,148,136,0.1)" : "rgba(0,0,0,0.04)",
                    color: active ? "#0F766E" : "#0F172A",
                  },
                  transition: "all 0.2s ease",
                }}
              >
                <ListItemIcon
                  sx={{
                    color: "inherit",
                    minWidth: collapsed ? 0 : 34,
                    justifyContent: "center",
                  }}
                >
                  <Icon size={18} />
                </ListItemIcon>
                {!collapsed && (
                  <ListItemText
                    primary={item.label}
                    slotProps={{
                      primary: {
                        sx: {
                          fontSize: "0.8125rem",
                          fontWeight: active ? 600 : 500,
                          color: "inherit",
                          fontFamily: "'Inter', sans-serif",
                          whiteSpace: "nowrap",
                        },
                      },
                    }}
                  />
                )}
                {active && !collapsed && (
                  <Box sx={{ width: 6, height: 6, borderRadius: "50%", bgcolor: "#0D9488", flexShrink: 0, ml: 1 }} />
                )}
              </ListItemButton>
            </Tooltip>
          );
        })}
      </List>

      {/* Logout */}
      <Divider sx={{ borderColor: "rgba(0,0,0,0.07)", mx: 1.5 }} />
      <Box sx={{ px: 1.5, py: 1.5 }}>
        <Tooltip title={collapsed ? "Sign Out" : ""} placement="right" arrow>
          <ListItemButton
            onClick={() => { logout(); navigate("/login"); }}
            sx={{
              borderRadius: "10px",
              px: collapsed ? 0 : 1.5,
              py: 1,
              justifyContent: collapsed ? "center" : "flex-start",
              color: "rgba(239,68,68,0.7)",
              "&:hover": { bgcolor: "rgba(239,68,68,0.07)", color: "rgb(239,68,68)" },
              transition: "all 0.2s",
            }}
          >
            <ListItemIcon sx={{ color: "inherit", minWidth: collapsed ? 0 : 34, justifyContent: "center" }}>
              <LogOut size={18} />
            </ListItemIcon>
            {!collapsed && (
              <ListItemText
                primary="Sign Out"
                slotProps={{ primary: { sx: { fontSize: "0.8125rem", fontWeight: 500, color: "inherit", fontFamily: "'Inter', sans-serif" } } }}
              />
            )}
          </ListItemButton>
        </Tooltip>
      </Box>

      {/* Version */}
      {!collapsed && (
        <Box sx={{ px: 2.5, pb: 1.5, textAlign: "center" }}>
          <Typography sx={{ fontSize: "0.58rem", color: "#CBD5E1", letterSpacing: "0.04em" }}>
            v 1.0.0
          </Typography>
        </Box>
      )}
    </Drawer>
  );
}
