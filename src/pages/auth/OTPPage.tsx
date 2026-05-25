import { useState, useRef, useEffect } from "react";
import { Box, Typography, TextField, Button, CircularProgress, Link, Paper } from "@mui/material";
import { ArrowLeft, MessageSquare } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import toast from "react-hot-toast";
import { login } from "../../api/user.api";
import useAppStore from "../../store/useAppStore";

function OTPPage() {
  const navigate = useNavigate();
  const { state } = useLocation();
  const mobileNumber: string = state?.mobileNumber ?? "";
  const newUser: boolean = state?.newUser ?? false;
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(30);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const setAuth = useAppStore((s) => s.setAuth);

  useEffect(() => {
    if (!mobileNumber) navigate("/login");
    const timer = setInterval(() => setResendTimer((t) => (t > 0 ? t - 1 : 0)), 1000);
    return () => clearInterval(timer);
  }, [mobileNumber, navigate]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const updated = [...otp];
    updated[index] = value;
    setOtp(updated);
    if (value && index < 5) inputs.current[index + 1]?.focus();
    if (updated.every((d) => d !== "") && index === 5) submitOTP(updated.join(""));
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) inputs.current[index - 1]?.focus();
  };

  const submitOTP = async (otpValue: string) => {
    setLoading(true);
    try {
      const res = await login({ mobileNumber, otp: otpValue });
      const { token, user } = res.data.data ?? res.data;
      const { userId, walletId } = user;
      setAuth(token, userId, walletId, user);
      toast.success("Login successful!");
      if (newUser && !user.tpinSet) navigate("/create-tpin");
      else navigate("/dashboard");
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Invalid OTP";
      toast.error(msg);
      setOtp(["", "", "", "", "", ""]);
      inputs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const maskedNumber = mobileNumber.length >= 4
    ? mobileNumber.slice(0, 2) + "••••" + mobileNumber.slice(-2)
    : mobileNumber;

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F4F6FB", display: "flex", alignItems: "center", justifyContent: "center", p: 2 }}>
      <Box sx={{ width: "100%", maxWidth: 420 }}>
        <Button
          startIcon={<ArrowLeft size={16} />}
          onClick={() => navigate("/login")}
          sx={{ mb: 2.5, color: "#64748B", fontWeight: 600, fontSize: "0.8125rem" }}
        >
          Back to Login
        </Button>

        <Paper sx={{ borderRadius: "20px", overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
          {/* Header strip */}
          <Box sx={{ background: "linear-gradient(135deg, #1a1461 0%, #0D9488 100%)", px: 3, py: 3, textAlign: "center" }}>
            <Box sx={{ width: 52, height: 52, borderRadius: "14px", bgcolor: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 1.5 }}>
              <MessageSquare size={24} color="#fff" />
            </Box>
            <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#fff", mb: 0.5 }}>
              Verify OTP
            </Typography>
            <Typography sx={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.65)" }}>
              Code sent to +91 {maskedNumber}
            </Typography>
          </Box>

          <Box sx={{ p: 3 }}>
            <Typography sx={{ fontSize: "0.75rem", color: "#94A3B8", fontWeight: 600, textAlign: "center", mb: 2 }}>
              ENTER 6-DIGIT OTP
            </Typography>
            <Box sx={{ display: "flex", gap: 1, justifyContent: "center", mb: 3 }}>
              {otp.map((digit, i) => (
                <TextField
                  key={i}
                  inputRef={(el) => (inputs.current[i] = el)}
                  value={digit}
                  onChange={(e) => handleChange(i, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(i, e)}
                  disabled={loading}
                  slotProps={{
                    htmlInput: {
                      maxLength: 1,
                      style: { textAlign: "center", fontSize: "1.375rem", fontWeight: 700, padding: "10px 0" },
                    },
                  }}
                  sx={{
                    width: 48,
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "10px",
                      "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#0D9488", borderWidth: 2 },
                    },
                  }}
                />
              ))}
            </Box>

            <Button
              variant="contained"
              fullWidth
              onClick={() => submitOTP(otp.join(""))}
              disabled={loading || otp.some((d) => d === "")}
              sx={{ py: 1.375, mb: 2, fontWeight: 700 }}
            >
              {loading ? <CircularProgress size={20} color="inherit" /> : "Verify OTP"}
            </Button>

            <Typography sx={{ fontSize: "0.8125rem", textAlign: "center", color: "#64748B" }}>
              {resendTimer > 0 ? (
                `Resend OTP in ${resendTimer}s`
              ) : (
                <Link
                  component="button"
                  sx={{ color: "#0D9488", fontWeight: 600, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}
                  onClick={() => { setResendTimer(30); toast.success("OTP resent!"); }}
                >
                  Resend OTP
                </Link>
              )}
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}

export default OTPPage;
