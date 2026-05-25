import { useState, useRef } from "react";
import { Box, Typography, TextField, Button, CircularProgress, Paper } from "@mui/material";
import { ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { createTpin } from "../../api/user.api";
import useAppStore from "../../store/useAppStore";

function PinInput({ label, value, onChange, disabled }: { label: string; value: string[]; onChange: (v: string[]) => void; disabled: boolean }) {
  const inputs = useRef<(HTMLInputElement | null)[]>([]);

  const handleChange = (i: number, v: string) => {
    if (!/^\d?$/.test(v)) return;
    const updated = [...value];
    updated[i] = v;
    onChange(updated);
    if (v && i < 3) inputs.current[i + 1]?.focus();
  };

  const handleKeyDown = (i: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !value[i] && i > 0) inputs.current[i - 1]?.focus();
  };

  return (
    <Box>
      <Typography sx={{ fontSize: "0.75rem", color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", mb: 1 }}>
        {label}
      </Typography>
      <Box sx={{ display: "flex", gap: 1.25 }}>
        {value.map((digit, i) => (
          <TextField
            key={i}
            inputRef={(el) => (inputs.current[i] = el)}
            value={digit}
            onChange={(e) => handleChange(i, e.target.value)}
            onKeyDown={(e) => handleKeyDown(i, e)}
            disabled={disabled}
            slotProps={{
              htmlInput: {
                maxLength: 1,
                style: { textAlign: "center", fontSize: "1.5rem", fontWeight: 700, padding: "12px 0", WebkitTextSecurity: "disc" as string },
              },
            }}
            sx={{
              width: 62,
              "& .MuiOutlinedInput-root": {
                borderRadius: "12px",
                "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "#0D9488", borderWidth: 2 },
              },
            }}
          />
        ))}
      </Box>
    </Box>
  );
}

function CreateTPINPage() {
  const navigate = useNavigate();
  const userId = useAppStore((s) => s.userId);
  const [pin, setPin] = useState(["", "", "", ""]);
  const [confirm, setConfirm] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    const tpin = pin.join("");
    const confirmTpin = confirm.join("");
    if (tpin.length < 4 || confirmTpin.length < 4) { toast.error("Please fill all 4 digits"); return; }
    if (tpin !== confirmTpin) { toast.error("PINs do not match"); return; }
    if (!userId) return;
    setLoading(true);
    try {
      await createTpin({ userId, tpin, confirmTpin });
      toast.success("TPIN created successfully!");
      navigate("/verify-tpin");
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Failed to create TPIN");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#F4F6FB", display: "flex", alignItems: "center", justifyContent: "center", p: 3 }}>
      <Box sx={{ width: "100%", maxWidth: 420 }}>
        <Paper sx={{ borderRadius: "20px", overflow: "hidden", boxShadow: "0 4px 24px rgba(0,0,0,0.07)" }}>
          {/* Header strip */}
          <Box sx={{ background: "linear-gradient(135deg, #1a1461 0%, #0D9488 100%)", px: 3, py: 3.5, textAlign: "center" }}>
            <Box sx={{ width: 56, height: 56, borderRadius: "16px", bgcolor: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 1.5 }}>
              <ShieldCheck size={28} color="#fff" />
            </Box>
            <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#fff", mb: 0.5 }}>
              Set Transaction PIN
            </Typography>
            <Typography sx={{ fontSize: "0.8rem", color: "rgba(255,255,255,0.65)" }}>
              Create a 4-digit PIN to secure your transactions
            </Typography>
          </Box>

          <Box sx={{ p: 3, display: "flex", flexDirection: "column", gap: 2.5 }}>
            <PinInput label="Enter PIN" value={pin} onChange={setPin} disabled={loading} />
            <PinInput label="Confirm PIN" value={confirm} onChange={setConfirm} disabled={loading} />

            <Button
              variant="contained"
              size="large"
              fullWidth
              onClick={handleSubmit}
              disabled={loading || pin.some((d) => !d) || confirm.some((d) => !d)}
              sx={{ py: 1.375, mt: 0.5, fontWeight: 700 }}
            >
              {loading ? <CircularProgress size={20} color="inherit" /> : "Set PIN"}
            </Button>
          </Box>
        </Paper>
      </Box>
    </Box>
  );
}

export default CreateTPINPage;
