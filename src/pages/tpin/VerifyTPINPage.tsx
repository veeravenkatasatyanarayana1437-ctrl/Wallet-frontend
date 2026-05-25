import { useState, useRef } from "react";
import { Box, Typography, TextField, Button, CircularProgress, Link, Paper } from "@mui/material";
import { Lock } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { verifyTpin } from "../../api/user.api";
import useAppStore from "../../store/useAppStore";

function VerifyTPINPage() {
  const navigate = useNavigate();
  const userId = useAppStore((s) => s.userId);
  const setTpinVerified = useAppStore((s) => s.setTpinVerified);
  const [pin, setPin] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [shake, setShake] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return;
    const updated = [...pin];
    updated[i] = v;
    setPin(updated);
    setError("");
    if (v && i < 3) inputs.current[i + 1]?.focus();
    if (updated.every((d) => d !== "") && i === 3) submitPin(updated.join(""));
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !pin[i] && i > 0) inputs.current[i - 1]?.focus();
  };

  const submitPin = async (tpin: string) => {
    if (!userId) return;
    setLoading(true);
    try {
      await verifyTpin({ userId, tpin });
      setTpinVerified(true);
      toast.success("PIN verified!");
      navigate("/dashboard");
    } catch {
      setShake(true);
      setError("Incorrect PIN. Please try again.");
      setPin(["", "", "", ""]);
      inputs.current[0]?.focus();
      setTimeout(() => setShake(false), 500);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F4F6FB", display: "flex", alignItems: "center", justifyContent: "center", p: 3 }}>
      <Box sx={{ width: "100%", maxWidth: 400 }}>
        <Paper sx={{ borderRadius: "20px", overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
          {/* Header strip */}
          <Box sx={{ background: "linear-gradient(135deg, #1a1461 0%, #0D9488 100%)", px: 3, py: 3.5, textAlign: "center" }}>
            <Box sx={{ width: 56, height: 56, borderRadius: "16px", bgcolor: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 1.5 }}>
              <Lock size={28} color="#fff" />
            </Box>
            <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#fff", mb: 0.5 }}>
              Enter Transaction PIN
            </Typography>
            <Typography sx={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.65)" }}>
              Enter your 4-digit TPIN to continue
            </Typography>
          </Box>

          <Box sx={{ p: 3 }}>
            <Typography sx={{ fontSize: "0.75rem", color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", textAlign: "center", mb: 2 }}>
              ENTER YOUR PIN
            </Typography>
            <Box
              sx={{
                display: "flex",
                gap: 1.5,
                justifyContent: "center",
                mb: 1.5,
                animation: shake ? "shake 0.4s ease" : "none",
                "@keyframes shake": {
                  "0%, 100%": { transform: "translateX(0)" },
                  "20%, 60%": { transform: "translateX(-8px)" },
                  "40%, 80%": { transform: "translateX(8px)" },
                },
              }}
            >
              {pin.map((digit, i) => (
                <TextField
                  key={i}
                  inputRef={(el) => (inputs.current[i] = el)}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  disabled={loading}
                  error={!!error}
                  slotProps={{
                    htmlInput: {
                      maxLength: 1,
                      style: { textAlign: "center", fontSize: "1.5rem", fontWeight: 700, padding: "12px 0", WebkitTextSecurity: "disc" as string },
                    },
                  }}
                  sx={{
                    width: 64,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "12px",
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#0D9488", borderWidth: 2 },
                    },
                  }}
                />
              ))}
            </Box>

            {error && (
              <Typography sx={{ fontSize: "0.8rem", color: "#EF4444", textAlign: "center", mb: 1.5 }}>
                {error}
              </Typography>
            )}

            <Button
              variant="contained"
              fullWidth
              onClick={() => submitPin(pin.join(""))}
              disabled={loading || pin.some((d) => !d)}
              sx={{ py: 1.375, mb: 2, fontWeight: 700 }}
            >
              {loading ? <CircularProgress size={20} color="inherit" /> : "Verify PIN"}
            </Button>

            <Typography sx={{ fontSize: "0.8125rem", textAlign: "center", color: "#64748B" }}>
              Forgot PIN?{" "}
              <Link
                component="button"
                sx={{ color: "#0D9488", fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}
                onClick={() => navigate("/profile")}
              >
                Update TPIN
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}

export default VerifyTPINPage;
