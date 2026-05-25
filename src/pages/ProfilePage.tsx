import { useState } from "react";
import { Box, Typography, Avatar, Paper, Button, Divider, Dialog, DialogTitle, DialogContent, DialogActions, TextField, CircularProgress, Chip, Grid } from "@mui/material";
import { LogOut, Lock, Mail, Phone, Calendar, Globe, CreditCard, User, ShieldCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { updateTpin } from "../api/user.api";
import useAppStore from "../store/useAppStore";

function PinRow({ label, value, onChange, disabled }: { label: string; value: string[]; onChange: (v: string[]) => void; disabled: boolean }) {
  return (
    <Box>
      <Typography variant="caption" color="text.secondary" sx={{ mb: 0.75, display: "block", fontWeight: 600 }}>{label}</Typography>
      <Box sx={{ display: "flex", gap: 1 }}>
        {value.map((digit, i) => (
          <TextField
            key={i}
            value={digit}
            onChange={(e) => {
              const v = e.target.value.replace(/\D/g, "").slice(0, 1);
              const updated = [...value];
              updated[i] = v;
              onChange(updated);
            }}
            disabled={disabled}
            slotProps={{
              htmlInput: { maxLength: 1, style: { textAlign: "center", fontWeight: 700, WebkitTextSecurity: "disc" as string, padding: "10px 0" } },
            }}
            sx={{ width: 52 }}
            size="small"
          />
        ))}
      </Box>
    </Box>
  );
}

function InfoRow({ icon: Icon, label, value }: { icon: React.ElementType; label: string; value?: string }) {
  if (!value) return null;
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 2, py: 1.25 }}>
      <Box sx={{ width: 28, height: 28, borderRadius: "7px", bgcolor: "rgba(13,148,136,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <Icon size={13} color="#0D9488" />
      </Box>
      <Box sx={{ minWidth: 0, flexGrow: 1, display: "flex", justifyContent: "space-between", alignItems: "center", gap: 2 }}>
        <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>{label}</Typography>
        <Typography sx={{ fontSize: "0.8125rem", fontWeight: 500, textAlign: "right" }}>{value}</Typography>
      </Box>
    </Box>
  );
}

function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout } = useAppStore();
  const userId = useAppStore((s) => s.userId);
  const [showTpin, setShowTpin] = useState(false);
  const [oldPin, setOldPin] = useState(["", "", "", ""]);
  const [newPin, setNewPin] = useState(["", "", "", ""]);
  const [confirmPin, setConfirmPin] = useState(["", "", "", ""]);
  const [updating, setUpdating] = useState(false);

  const initials = user ? `${user.firstName?.[0] ?? ""}${user.lastName?.[0] ?? ""}`.toUpperCase() : "U";
  const fullName = user?.fullName || `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim() || "User";

  const handleLogout = () => { logout(); navigate("/login"); };

  const handleUpdateTpin = async () => {
    const oldTpin = oldPin.join(""), newTpin = newPin.join(""), confirmTpin = confirmPin.join("");
    if (oldTpin.length < 4 || newTpin.length < 4) { toast.error("Enter complete PINs"); return; }
    if (newTpin !== confirmTpin) { toast.error("New PINs do not match"); return; }
    if (!userId) return;
    setUpdating(true);
    try {
      await updateTpin({ userId, oldTpin, newTpin });
      toast.success("TPIN updated!");
      setShowTpin(false);
      setOldPin(["", "", "", ""]); setNewPin(["", "", "", ""]); setConfirmPin(["", "", "", ""]);
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Failed to update TPIN");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <Grid container spacing={2.5} sx={{ alignItems: "flex-start" }}>
      {/* Left: Profile card */}
      <Grid size={{ xs: 12, md: 4 }}>
        <Paper sx={{ overflow: "hidden" }}>
          <Box sx={{ background: "linear-gradient(135deg, #2D2A7A 0%, #4F46E5 50%, #0F766E 100%)", px: 3, py: 3.5, textAlign: "center", position: "relative" }}>
            <Box sx={{ position: "absolute", top: -30, right: -20, width: 120, height: 120, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.05)" }} />
            <Avatar sx={{ width: 64, height: 64, background: "rgba(255,255,255,0.2)", fontSize: "1.375rem", fontWeight: 700, mx: "auto", mb: 1.5, border: "3px solid rgba(255,255,255,0.3)", backdropFilter: "blur(10px)" }}>
              {initials}
            </Avatar>
            <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#fff", lineHeight: 1.2 }}>{fullName}</Typography>
            <Typography sx={{ fontSize: "0.78rem", color: "rgba(255,255,255,0.6)", mt: 0.5 }}>{user?.mobileNo}</Typography>
            {user?.kycStatus && (
              <Chip label={`KYC ${user.kycStatus}`} size="small" sx={{ mt: 1.25, height: 20, fontSize: "0.62rem", bgcolor: "rgba(16,185,129,0.2)", color: "#6EE7B7", border: "1px solid rgba(110,231,183,0.3)" }} />
            )}
          </Box>
          <Box sx={{ p: 2.5 }}>
            <Button
              fullWidth
              variant="outlined"
              color="error"
              size="small"
              onClick={handleLogout}
              startIcon={<LogOut size={14} />}
              sx={{ borderColor: "rgba(244,63,94,0.3)", color: "error.main", "&:hover": { borderColor: "error.main", bgcolor: "rgba(244,63,94,0.04)" } }}
            >
              Sign Out
            </Button>
          </Box>
        </Paper>
      </Grid>

      {/* Right: Details */}
      <Grid size={{ xs: 12, md: 8 }}>
        {/* Personal Info */}
        <Paper sx={{ mb: 2 }}>
          <Box sx={{ px: 2.5, py: 1.75, display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ width: 28, height: 28, borderRadius: "7px", bgcolor: "rgba(13,148,136,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <User size={13} color="#0D9488" />
            </Box>
            <Typography sx={{ fontWeight: 700, fontSize: "0.9rem" }}>Personal Information</Typography>
          </Box>
          <Divider />
          <Box sx={{ px: 2.5 }}>
            <Grid container>
              <Grid size={{ xs: 12, sm: 6 }}>
                <InfoRow icon={User} label="First Name" value={user?.firstName} />
                <Divider />
                <InfoRow icon={User} label="Last Name" value={user?.lastName} />
                <Divider />
                <InfoRow icon={Mail} label="Email" value={user?.email} />
                <Divider />
                <InfoRow icon={Phone} label="Mobile" value={user?.mobileNo} />
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }} sx={{ borderLeft: { sm: "1px solid rgba(0,0,0,0.07)" }, pl: { sm: 2 } }}>
                <InfoRow icon={Calendar} label="Date of Birth" value={user?.dateOfBirth} />
                {user?.dateOfBirth && <Divider />}
                <InfoRow icon={Globe} label="Nationality" value={user?.nationality} />
                {user?.nationality && <Divider />}
                <InfoRow icon={Globe} label="Country" value={user?.country} />
                {user?.country && <Divider />}
                <InfoRow icon={CreditCard} label="National ID" value={user?.nationalId} />
              </Grid>
            </Grid>
          </Box>
        </Paper>

        {/* Security */}
        <Paper>
          <Box sx={{ px: 2.5, py: 1.75, display: "flex", alignItems: "center", gap: 1 }}>
            <Box sx={{ width: 28, height: 28, borderRadius: "7px", bgcolor: "rgba(13,148,136,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ShieldCheck size={13} color="#0D9488" />
            </Box>
            <Typography sx={{ fontWeight: 700, fontSize: "0.9rem" }}>Security</Typography>
          </Box>
          <Divider />
          <Box sx={{ px: 2.5, py: 1.75, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box sx={{ width: 36, height: 36, borderRadius: "9px", bgcolor: "rgba(13,148,136,0.08)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Lock size={15} color="#0D9488" />
              </Box>
              <Box>
                <Typography sx={{ fontSize: "0.875rem", fontWeight: 600 }}>Transaction PIN (TPIN)</Typography>
                <Typography variant="caption" color="text.secondary">4-digit PIN used to authorize transactions</Typography>
              </Box>
            </Box>
            <Button variant="outlined" size="small" onClick={() => setShowTpin(true)} sx={{ flexShrink: 0 }}>
              Change PIN
            </Button>
          </Box>
        </Paper>
      </Grid>

      {/* TPIN Dialog */}
      <Dialog open={showTpin} onClose={() => !updating && setShowTpin(false)} slotProps={{ paper: { sx: { borderRadius: "12px", minWidth: 320, maxWidth: 360 } } }}>
        <DialogTitle>Change Transaction PIN</DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 0.5 }}>
            <PinRow label="Current PIN" value={oldPin} onChange={setOldPin} disabled={updating} />
            <PinRow label="New PIN" value={newPin} onChange={setNewPin} disabled={updating} />
            <PinRow label="Confirm New PIN" value={confirmPin} onChange={setConfirmPin} disabled={updating} />
          </Box>
        </DialogContent>
        <DialogActions sx={{ pb: 2, px: 2.5, gap: 1 }}>
          <Button onClick={() => setShowTpin(false)} variant="outlined" size="small" disabled={updating}>Cancel</Button>
          <Button onClick={handleUpdateTpin} variant="contained" size="small" disabled={updating}>
            {updating ? <CircularProgress size={16} color="inherit" /> : "Update PIN"}
          </Button>
        </DialogActions>
      </Dialog>
    </Grid>
  );
}

export default ProfilePage;
