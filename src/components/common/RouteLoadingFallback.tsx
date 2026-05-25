import { Box, Typography, LinearProgress } from "@mui/material";
import { Wallet } from "lucide-react";

export default function RouteLoadingFallback() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F4F6FB",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 3,
      }}
    >
      {/* Logo */}
      <Box
        sx={{
          width: 60,
          height: 60,
          borderRadius: "18px",
          background: "linear-gradient(135deg, #0D9488 0%, #0F766E 100%)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 8px 32px rgba(13,148,136,0.35)",
          animation: "pulse 1.8s ease-in-out infinite",
          "@keyframes pulse": {
            "0%, 100%": { transform: "scale(1)", boxShadow: "0 8px 32px rgba(13,148,136,0.35)" },
            "50%": { transform: "scale(1.06)", boxShadow: "0 12px 40px rgba(13,148,136,0.5)" },
          },
        }}
      >
        <Wallet size={28} color="#fff" />
      </Box>

      <Box sx={{ textAlign: "center" }}>
        <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#0F172A", mb: 0.5 }}>
          DigiWallet
        </Typography>
        <Typography sx={{ fontSize: "0.8rem", color: "#94A3B8" }}>
          Loading…
        </Typography>
      </Box>

      {/* Progress bar */}
      <Box sx={{ width: 180 }}>
        <LinearProgress
          sx={{
            borderRadius: 10,
            height: 3,
            bgcolor: "rgba(13,148,136,0.1)",
            "& .MuiLinearProgress-bar": {
              borderRadius: 10,
              background: "linear-gradient(90deg, #0D9488, #0F766E)",
            },
          }}
        />
      </Box>
    </Box>
  );
}
