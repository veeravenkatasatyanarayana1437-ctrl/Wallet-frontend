import { useState } from "react";
import {
  AppBar, Toolbar, Typography, IconButton, Avatar, Box, Badge, Button, Chip,
} from "@mui/material";
import { Bell, Eye, EyeOff, Plus, ArrowUpRight } from "lucide-react";
import { useNavigate } from "react-router-dom";
import useAppStore from "../../store/useAppStore";
import { DRAWER_WIDTH } from "./Sidebar";

const fmt = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(n);

export default function Header() {
  const navigate = useNavigate();
  const { user, wallet, walletId } = useAppStore();
  const [balanceVisible, setBalanceVisible] = useState(false);

  const initials = user
    ? `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase()
    : "U";

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  const maskedWalletId = walletId
    ? `ID: ••••${walletId.slice(-6)}`
    : "ID: ••••••";

  return (
    <AppBar
      position="fixed"
      elevation={0}
      sx={{
        ml: { md: `${DRAWER_WIDTH}px` },
        width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
        bgcolor: "#FFFFFF",
        borderBottom: "1px solid rgba(0,0,0,0.07)",
        zIndex: 1200,
      }}
    >
      <Toolbar
        sx={{
          minHeight: "64px !important",
          px: { xs: 2, md: 3 },
          gap: 2,
        }}
      >
        {/* Left: Greeting */}
        <Box sx={{ flexShrink: 0 }}>
          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: { xs: "0.9375rem", md: "1rem" },
              color: "#0F172A",
              lineHeight: 1.2,
            }}
          >
            {greeting}, {user?.firstName ?? "there"}
          </Typography>
          <Typography
            variant="caption"
            sx={{ color: "#94A3B8", lineHeight: 1, display: { xs: "none", sm: "block" } }}
          >
            {new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
          </Typography>
        </Box>

        {/* Center: Wallet info strip — desktop only */}
        <Box
          sx={{
            display: { xs: "none", md: "flex" },
            alignItems: "center",
            gap: 1.5,
            flex: 1,
            justifyContent: "center",
          }}
        >
          {/* Wallet ID chip */}
          <Chip
            label={maskedWalletId}
            size="small"
            sx={{
              fontFamily: "monospace",
              fontSize: "0.72rem",
              fontWeight: 600,
              bgcolor: "rgba(13,148,136,0.07)",
              color: "#0F766E",
              border: "1px solid rgba(13,148,136,0.18)",
              height: 24,
            }}
          />

          {/* Balance display */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
            <Typography
              sx={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: "1rem",
                color: "#0F172A",
                letterSpacing: "-0.01em",
                minWidth: 110,
              }}
            >
              {balanceVisible ? fmt(wallet?.balance ?? 0) : "₹ ●●●●●"}
            </Typography>
            <IconButton
              size="small"
              onClick={() => setBalanceVisible((p) => !p)}
              sx={{
                width: 28,
                height: 28,
                color: "#64748B",
                "&:hover": { color: "#0D9488", bgcolor: "rgba(13,148,136,0.07)" },
              }}
            >
              {balanceVisible ? <EyeOff size={15} /> : <Eye size={15} />}
            </IconButton>
          </Box>
        </Box>

        {/* Right: Actions */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, ml: "auto" }}>
          {/* Add Money — desktop */}
          <Button
            variant="contained"
            size="small"
            startIcon={<Plus size={14} />}
            onClick={() => navigate("/add-money")}
            sx={{
              display: { xs: "none", sm: "flex" },
              fontSize: "0.75rem",
              fontWeight: 600,
              px: 1.5,
              py: 0.75,
            }}
          >
            Add Money
          </Button>

          {/* Transfer — desktop */}
          <Button
            variant="outlined"
            size="small"
            startIcon={<ArrowUpRight size={14} />}
            onClick={() => navigate("/transfer")}
            sx={{
              display: { xs: "none", sm: "flex" },
              fontSize: "0.75rem",
              fontWeight: 600,
              px: 1.5,
              py: 0.75,
              borderColor: "#0D9488",
              color: "#0D9488",
              "&:hover": { borderColor: "#0F766E", bgcolor: "rgba(13,148,136,0.05)" },
            }}
          >
            Transfer
          </Button>

          {/* Bell */}
          <IconButton
            size="small"
            sx={{
              width: 38,
              height: 38,
              bgcolor: "#F8F9FE",
              borderRadius: "10px",
              border: "1.5px solid rgba(0,0,0,0.07)",
              color: "#64748B",
              "&:hover": { bgcolor: "#F0F2F8", color: "#0F172A" },
            }}
          >
            <Badge variant="dot" color="error" sx={{ "& .MuiBadge-dot": { width: 7, height: 7 } }}>
              <Bell size={16} />
            </Badge>
          </IconButton>

          {/* Avatar chip */}
          <Box
            onClick={() => navigate("/profile")}
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
              px: 1,
              py: 0.5,
              borderRadius: "10px",
              cursor: "pointer",
              border: "1.5px solid rgba(0,0,0,0.07)",
              bgcolor: "#F8F9FE",
              "&:hover": { bgcolor: "#F0F2F8" },
              transition: "all 0.2s",
            }}
          >
            <Avatar
              sx={{
                width: 30,
                height: 30,
                background: "linear-gradient(135deg, #0F766E, #0D9488)",
                fontSize: "0.72rem",
                fontWeight: 700,
              }}
            >
              {initials}
            </Avatar>
            <Box sx={{ display: { xs: "none", md: "block" } }}>
              <Typography sx={{ fontSize: "0.78rem", fontWeight: 600, lineHeight: 1.2, color: "#0F172A" }}>
                {user?.firstName ?? "User"}
              </Typography>
              <Typography sx={{ fontSize: "0.62rem", color: "#94A3B8", lineHeight: 1 }}>
                Member
              </Typography>
            </Box>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}
