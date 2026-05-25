import { Box, Typography, Button } from "@mui/material";
import { Wallet, Zap, ShieldCheck, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const FEATURES = [
  { icon: Zap, text: "Instant wallet-to-wallet transfers" },
  { icon: ShieldCheck, text: "Bank-grade security with TPIN" },
  { icon: ArrowRight, text: "Pay utility bills in seconds" },
];

function SplashPage() {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3.5,
        p: 3,
        background: "linear-gradient(145deg, #0D3B37 0%, #0F766E 40%, #0D9488 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Decorative blobs */}
      <Box sx={{ position: "absolute", top: -80, right: -80, width: 320, height: 320, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.04)", pointerEvents: "none" }} />
      <Box sx={{ position: "absolute", bottom: -100, left: -60, width: 260, height: 260, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.03)", pointerEvents: "none" }} />

      <Box
        sx={{
          width: 88,
          height: 88,
          borderRadius: "26px",
          background: "linear-gradient(135deg, #0D9488 0%, #0F766E 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 0 48px rgba(13,148,136,0.55)",
        }}
      >
        <Wallet size={42} color="#fff" />
      </Box>

      <Box sx={{ textAlign: "center" }}>
        <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "2.25rem", color: "#fff", lineHeight: 1.15, letterSpacing: "-0.02em", mb: 0.75 }}>
          DigiWallet
        </Typography>
        <Typography sx={{ fontSize: "1rem", color: "rgba(255,255,255,0.6)", lineHeight: 1.55 }}>
          Fast, secure digital payments
        </Typography>
      </Box>

      <Box sx={{ display: "flex", flexDirection: "column", gap: 1.25, width: "100%", maxWidth: 320 }}>
        {FEATURES.map(({ icon: Icon, text }) => (
          <Box key={text} sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
            <Box sx={{ width: 28, height: 28, borderRadius: "8px", bgcolor: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon size={14} color="rgba(255,255,255,0.8)" />
            </Box>
            <Typography sx={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.72)" }}>{text}</Typography>
          </Box>
        ))}
      </Box>

      <Box sx={{ width: "100%", maxWidth: 360, display: "flex", flexDirection: "column", gap: 1.25, mt: 1 }}>
        <Button
          variant="contained"
          size="large"
          fullWidth
          onClick={() => navigate("/login")}
          sx={{ py: 1.375, fontSize: "0.9375rem", fontWeight: 700, background: "linear-gradient(135deg, #0D9488, #0F766E)", boxShadow: "0 4px 20px rgba(13,148,136,0.45)" }}
        >
          Get Started
        </Button>
        <Button
          variant="outlined"
          size="large"
          fullWidth
          onClick={() => navigate("/register")}
          sx={{ py: 1.375, fontSize: "0.9375rem", fontWeight: 600, borderColor: "rgba(255,255,255,0.25)", color: "#fff", "&:hover": { borderColor: "rgba(255,255,255,0.5)", bgcolor: "rgba(255,255,255,0.07)" } }}
        >
          Create Account
        </Button>
      </Box>
    </Box>
  );
}

export default SplashPage;
