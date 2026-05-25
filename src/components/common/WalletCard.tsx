import { Box, Typography, IconButton, Chip } from "@mui/material";
import { Eye, EyeOff, Plus, ArrowUpRight, Wifi } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { WalletDTO } from "../../types";

interface Props { wallet: WalletDTO | null; }

const fmt = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(n);

export default function WalletCard({ wallet }: Props) {
  const [hidden, setHidden] = useState(false);
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        background: "linear-gradient(135deg, #134E4A 0%, #0F766E 25%, #0D9488 60%, #0891B2 85%, #06B6D4 100%)",
        borderRadius: "20px",
        p: { xs: 2.5, md: 3 },
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        boxShadow: "0 20px 60px rgba(13,148,136,0.45), 0 4px 16px rgba(0,0,0,0.2)",
        minHeight: 210,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        cursor: "default",
        transition: "transform 0.25s ease, box-shadow 0.25s ease",
        "&:hover": {
          transform: "translateY(-3px)",
          boxShadow: "0 28px 72px rgba(13,148,136,0.5), 0 6px 20px rgba(0,0,0,0.25)",
        },
      }}
    >
      {/* Decorative blobs */}
      <Box sx={{ position: "absolute", top: -80, right: -60, width: 280, height: 280, borderRadius: "50%", background: "rgba(255,255,255,0.06)", pointerEvents: "none" }} />
      <Box sx={{ position: "absolute", bottom: -60, left: -30, width: 200, height: 200, borderRadius: "50%", background: "rgba(255,255,255,0.04)", pointerEvents: "none" }} />
      {/* Dot grid pattern */}
      <Box sx={{
        position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.06,
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)",
        backgroundSize: "22px 22px",
      }} />

      {/* Top row */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", position: "relative" }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
          <Box sx={{ display: "flex", gap: 0.4 }}>
            {[0, 1, 2].map((i) => (
              <Box key={i} sx={{ width: i === 0 ? 28 : i === 1 ? 22 : 16, height: 18, borderRadius: "4px", bgcolor: "rgba(255,255,255,0.22)", border: "1px solid rgba(255,255,255,0.15)" }} />
            ))}
          </Box>
          <Typography sx={{ fontSize: "0.67rem", fontWeight: 700, letterSpacing: "0.12em", opacity: 0.75, textTransform: "uppercase" }}>
            DigiWallet
          </Typography>
        </Box>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Chip
            label={wallet?.status ?? "Active"}
            size="small"
            sx={{ bgcolor: "rgba(16,185,129,0.2)", color: "#6EE7B7", fontSize: "0.62rem", height: 20, border: "1px solid rgba(110,231,183,0.25)", fontWeight: 700 }}
          />
          <IconButton
            size="small"
            onClick={() => setHidden((p) => !p)}
            sx={{ color: "rgba(255,255,255,0.7)", p: 0.5, "&:hover": { color: "#fff", bgcolor: "rgba(255,255,255,0.12)", borderRadius: "7px" } }}
          >
            {hidden ? <EyeOff size={16} /> : <Eye size={16} />}
          </IconButton>
        </Box>
      </Box>

      {/* Balance */}
      <Box sx={{ position: "relative" }}>
        <Typography sx={{ fontSize: "0.7rem", opacity: 0.6, mb: 0.5, letterSpacing: "0.06em", textTransform: "uppercase" }}>
          Available Balance
        </Typography>
        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: { xs: "2rem", md: "2.375rem" },
            fontWeight: 800,
            letterSpacing: "-0.03em",
            lineHeight: 1,
            mb: 1.5,
          }}
        >
          {hidden ? "₹ ●●●●●●" : fmt(wallet?.balance ?? 0)}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography sx={{ fontSize: "0.72rem", opacity: 0.45, letterSpacing: "0.14em", fontFamily: "monospace" }}>
            {wallet ? `•••• •••• •••• ${wallet.walletId.slice(-4)}` : "•••• •••• •••• ••••"}
          </Typography>
          <Wifi size={18} style={{ opacity: 0.4, transform: "rotate(90deg)" }} />
        </Box>
      </Box>

      {/* Action buttons */}
      <Box sx={{ display: "flex", gap: 1, position: "relative" }}>
        {[
          { label: "Add Money", icon: Plus, path: "/add-money" },
          { label: "Transfer", icon: ArrowUpRight, path: "/transfer" },
        ].map(({ label, icon: Icon, path }) => (
          <Box
            key={label}
            onClick={() => navigate(path)}
            sx={{
              flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 0.75,
              py: 1.1, borderRadius: "10px", cursor: "pointer",
              bgcolor: "rgba(255,255,255,0.12)",
              backdropFilter: "blur(10px)",
              border: "1px solid rgba(255,255,255,0.18)",
              "&:hover": { bgcolor: "rgba(255,255,255,0.22)", transform: "translateY(-1px)" },
              transition: "all 0.2s ease",
            }}
          >
            <Icon size={15} />
            <Typography sx={{ fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.01em" }}>{label}</Typography>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
