import { useState, useRef } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  TextField,
  Typography,
  CircularProgress,
} from "@mui/material";
import { Lock } from "lucide-react";
import toast from "react-hot-toast";
import { verifyTpin } from "../../api/user.api";
import useAppStore from "../../store/useAppStore";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onVerified: () => void;
}

function TPINModal({ isOpen, onClose, onVerified }: Props) {
  const [pin, setPin] = useState(["", "", "", ""]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [attempts, setAttempts] = useState(0);
  const [locked, setLocked] = useState(false);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const userId = useAppStore((s) => s.userId);

  const handleChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const updated = [...pin];
    updated[index] = value;
    setPin(updated);
    setError("");
    if (value && index < 3) inputs.current[index + 1]?.focus();
    if (updated.every((d) => d !== "") && index === 3) submitPin(updated.join(""));
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent) => {
    if (e.key === "Backspace" && !pin[index] && index > 0) inputs.current[index - 1]?.focus();
  };

  const submitPin = async (tpin: string) => {
    if (!userId) return;
    setLoading(true);
    try {
      await verifyTpin({ userId, tpin });
      onVerified();
      handleClose();
    } catch {
      const newAttempts = attempts + 1;
      setAttempts(newAttempts);
      if (newAttempts >= 3) {
        setLocked(true);
        toast.error("Too many attempts. Try again in 30 seconds.");
        setTimeout(() => { setLocked(false); setAttempts(0); }, 30000);
      } else {
        setError(`Incorrect PIN. ${3 - newAttempts} attempt(s) remaining.`);
      }
      setPin(["", "", "", ""]);
      inputs.current[0]?.focus();
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setPin(["", "", "", ""]);
    setError("");
    setLoading(false);
    onClose();
  };

  return (
    <Dialog
      open={isOpen}
      onClose={handleClose}
      slotProps={{ paper: { sx: { bgcolor: "background.paper", borderRadius: 3, minWidth: 320, p: 1 } } }}
    >
      <DialogTitle sx={{ textAlign: "center", pb: 0 }}>
        <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 1 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: "14px",
              bgcolor: "rgba(13,148,136,0.12)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <Lock size={22} color="#0D9488" />
          </Box>
          <Typography variant="h6" sx={{ fontWeight: 600 }}>Enter TPIN</Typography>
          <Typography variant="body2" color="text.secondary">
            4-digit Transaction PIN
          </Typography>
        </Box>
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", mt: 2 }}>
          {pin.map((digit, i) => (
            <TextField
              key={i}
              inputRef={(el) => (inputs.current[i] = el)}
              value={digit}
              onChange={(e) => handleChange(i, e.target.value)}
              onKeyDown={(e) => handleKeyDown(i, e)}
              disabled={loading || locked}
              slotProps={{
                htmlInput: {
                  maxLength: 1,
                  style: {
                    textAlign: "center",
                    fontSize: "1.5rem",
                    fontWeight: 700,
                    padding: "12px 0",
                    WebkitTextSecurity: "disc",
                  },
                },
              }}
              sx={{ width: 56 }}
            />
          ))}
        </Box>
        {error && (
          <Typography
            variant="body2"
            color="error"
            sx={{ textAlign: "center", mt: 1.5, animation: "shake 0.3s ease" }}
          >
            {error}
          </Typography>
        )}
        {locked && (
          <Typography variant="body2" color="warning.main" sx={{ textAlign: "center", mt: 1.5 }}>
            Locked. Try again in 30 seconds.
          </Typography>
        )}
      </DialogContent>
      <DialogActions sx={{ justifyContent: "center", pb: 2, gap: 1 }}>
        <Button onClick={handleClose} variant="outlined" disabled={loading}>Cancel</Button>
        <Button
          onClick={() => submitPin(pin.join(""))}
          variant="contained"
          disabled={loading || locked || pin.some((d) => d === "")}
          startIcon={loading ? <CircularProgress size={16} color="inherit" /> : null}
        >
          Confirm
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default TPINModal;
