import { useState } from "react";
import { Box, Typography, TextField, Button, CircularProgress, Link, InputAdornment, Paper, Alert } from "@mui/material";
import { Phone, Wallet2, ShieldCheck, Zap, ArrowRight, Clock } from "lucide-react";
import { useNavigate, useLocation, useSearchParams, Link as RouterLink } from "react-router-dom";

function LoginPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const [searchParams] = useSearchParams();
  const sessionExpired = searchParams.get("session") === "expired";
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSendOTP = () => {
    if (mobile.length !== 10) { setError("Enter a valid 10-digit mobile number"); return; }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      navigate("/login/otp", { state: { mobileNumber: mobile, newUser: state?.newUser ?? false } });
    }, 300);
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", bgcolor: "#F0F2FA" }}>
      {/* Left panel */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "center",
          width: "45%",
          background: "linear-gradient(145deg, #0D3B37 0%, #0F766E 40%, #0D9488 100%)",
          px: 6,
          py: 4,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box sx={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.04)" }} />
        <Box sx={{ position: "absolute", bottom: -80, left: -40, width: 220, height: 220, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.03)" }} />

        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 6 }}>
          <Box sx={{ width: 36, height: 36, borderRadius: "10px", bgcolor: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Wallet2 size={18} color="#fff" />
          </Box>
          <Typography sx={{ fontWeight: 800, fontSize: "1.125rem", color: "#fff" }}>DigiWallet</Typography>
        </Box>

        <Typography sx={{ fontWeight: 800, fontSize: "2rem", color: "#fff", lineHeight: 1.2, mb: 1.5, letterSpacing: "-0.02em" }}>
          Your Money,<br />Your Control.
        </Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "0.9rem", mb: 4, lineHeight: 1.6 }}>
          Fast, secure digital payments. Send money, pay bills, and manage your finances — all in one place.
        </Typography>

        {[
          { icon: Zap, text: "Instant wallet-to-wallet transfers" },
          { icon: ShieldCheck, text: "Bank-grade security with TPIN" },
          { icon: ArrowRight, text: "Pay utility bills in seconds" },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <Box key={item.text} sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.25 }}>
              <Box sx={{ width: 28, height: 28, borderRadius: "7px", bgcolor: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Icon size={14} color="rgba(255,255,255,0.8)" />
              </Box>
              <Typography sx={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.75)" }}>{item.text}</Typography>
            </Box>
          );
        })}
      </Box>

      {/* Right panel */}
      <Box sx={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", p: { xs: 2, md: 5 } }}>
        <Box sx={{ width: "100%", maxWidth: 400 }}>
          {/* Mobile brand */}
          <Box sx={{ display: { xs: "flex", md: "none" }, alignItems: "center", gap: 1.5, mb: 4 }}>
            <Box sx={{ width: 32, height: 32, borderRadius: "9px", background: "linear-gradient(135deg, #0F766E, #0D9488)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Wallet2 size={16} color="#fff" />
            </Box>
            <Typography sx={{ fontWeight: 800, fontSize: "1.0625rem", color: "text.primary" }}>DigiWallet</Typography>
          </Box>

          {sessionExpired && (
            <Alert
              severity="warning"
              icon={<Clock size={16} />}
              sx={{ mb: 2.5, borderRadius: "10px", fontSize: "0.8125rem", bgcolor: "#FFFBEB", border: "1px solid rgba(245,158,11,0.25)", color: "#92400E", "& .MuiAlert-icon": { color: "#F59E0B" } }}
            >
              Your session expired. Please sign in again.
            </Alert>
          )}

          <Typography sx={{ fontWeight: 800, fontSize: "1.625rem", color: "text.primary", letterSpacing: "-0.02em", mb: 0.5 }}>
            Sign in
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Enter your mobile number to receive OTP
          </Typography>

          <Paper sx={{ p: 2.5 }}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1.5 }}>
              <TextField
                label="Mobile Number"
                value={mobile}
                onChange={(e) => { setMobile(e.target.value.replace(/\D/g, "").slice(0, 10)); setError(""); }}
                error={!!error}
                helperText={error}
                slotProps={{
                  htmlInput: { inputMode: "numeric" },
                  input: { startAdornment: <InputAdornment position="start"><Phone size={16} color="#94A3B8" /></InputAdornment> },
                }}
                fullWidth size="small"
                placeholder="10-digit mobile number"
              />
              <Button
                variant="contained"
                fullWidth
                onClick={handleSendOTP}
                disabled={loading || mobile.length !== 10}
                sx={{ py: 1.25 }}
              >
                {loading ? <CircularProgress size={18} color="inherit" /> : "Send OTP"}
              </Button>
            </Box>
          </Paper>

          <Typography variant="body2" sx={{ textAlign: "center", mt: 2.5 }} color="text.secondary">
            New user?{" "}
            <Link component={RouterLink} to="/register" color="primary" underline="hover" sx={{ fontWeight: 600 }}>
              Create Account
            </Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default LoginPage;
