import { Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import { Home, ArrowLeft, Wallet } from "lucide-react";
import useAppStore from "../store/useAppStore";

export default function NotFoundPage() {
  const navigate = useNavigate();
  const token = useAppStore((s) => s.token);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        bgcolor: "#F4F6FB",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        p: 3,
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background blobs */}
      <Box sx={{ position: "absolute", top: -120, right: -80, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(13,148,136,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />
      <Box sx={{ position: "absolute", bottom: -80, left: -60, width: 320, height: 320, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />

      <Box sx={{ textAlign: "center", maxWidth: 480, position: "relative" }}>
        {/* Brand */}
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1.25, mb: 5 }}>
          <Box sx={{ width: 34, height: 34, borderRadius: "10px", background: "linear-gradient(135deg, #0D9488, #0F766E)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Wallet size={17} color="#fff" />
          </Box>
          <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#0F172A" }}>
            DigiWallet
          </Typography>
        </Box>

        {/* 404 number */}
        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 800,
            fontSize: { xs: "7rem", md: "9rem" },
            lineHeight: 1,
            background: "linear-gradient(135deg, #0D9488 0%, #0F766E 50%, #0D9488 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
            mb: 2,
            letterSpacing: "-0.04em",
          }}
        >
          404
        </Typography>

        <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.375rem", color: "#0F172A", mb: 1 }}>
          Page not found
        </Typography>
        <Typography sx={{ fontSize: "0.9rem", color: "#64748B", lineHeight: 1.65, mb: 4, maxWidth: 360, mx: "auto" }}>
          The page you're looking for doesn't exist or has been moved.
          Let's get you back on track.
        </Typography>

        <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", flexWrap: "wrap" }}>
          <Button
            variant="contained"
            startIcon={<Home size={15} />}
            onClick={() => navigate(token ? "/dashboard" : "/login")}
            sx={{ px: 3, py: 1.125, fontWeight: 700, fontSize: "0.875rem" }}
          >
            {token ? "Go to Dashboard" : "Go to Login"}
          </Button>
          <Button
            variant="outlined"
            startIcon={<ArrowLeft size={15} />}
            onClick={() => navigate(-1)}
            sx={{ px: 3, py: 1.125, fontWeight: 600, fontSize: "0.875rem", borderColor: "rgba(13,148,136,0.35)", color: "#0D9488", "&:hover": { borderColor: "#0D9488", bgcolor: "rgba(13,148,136,0.04)" } }}
          >
            Go Back
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
