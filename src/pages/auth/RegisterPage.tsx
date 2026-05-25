import { useState } from "react";
import { Box, Typography, TextField, Button, CircularProgress, Grid, MenuItem, Link, Paper, Divider, InputAdornment } from "@mui/material";
import { ArrowLeft, User, Phone, Mail, Calendar, Globe, CreditCard, Wallet2, CheckCircle2, ArrowRight, ShieldCheck, Zap } from "lucide-react";
import { useNavigate, Link as RouterLink } from "react-router-dom";
import toast from "react-hot-toast";
import { registerUser } from "../../api/user.api";
import { RegisterRequest } from "../../types";

const GENDERS = ["Male", "Female", "Other"];

const FEATURES = [
  { icon: Zap,         text: "Instant wallet-to-wallet transfers" },
  { icon: ShieldCheck, text: "Bank-grade security with TPIN" },
  { icon: ArrowRight,  text: "Pay utility bills in seconds" },
];

const STEPS = ["Personal Info", "Contact", "Identity"];

function SectionHeader({ icon: Icon, title }: { icon: React.ElementType; title: string }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.75 }}>
      <Box sx={{ width: 30, height: 30, borderRadius: "8px", bgcolor: "rgba(13,148,136,0.08)", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(13,148,136,0.12)" }}>
        <Icon size={14} color="#0D9488" />
      </Box>
      <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "0.875rem", color: "#0F172A" }}>
        {title}
      </Typography>
    </Box>
  );
}

function RegisterPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<RegisterRequest>({
    username: "", firstName: "", lastName: "", fullName: "",
    mobileNo: "", email: "", nationality: "", countryCode: "+91",
    country: "", gender: "", dateOfBirth: "", nationalId: "",
  });

  const handleChange = (field: keyof RegisterRequest) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setForm((prev) => {
      const updated = { ...prev, [field]: value };
      if (field === "firstName" || field === "lastName")
        updated.fullName = `${field === "firstName" ? value : prev.firstName} ${field === "lastName" ? value : prev.lastName}`.trim();
      return updated;
    });
  };

  const validateStep = (): boolean => {
    if (step === 0) {
      if (!form.firstName) { toast.error("First name is required"); return false; }
      if (!form.lastName)  { toast.error("Last name is required");  return false; }
      if (!form.username)  { toast.error("Username is required");   return false; }
    }
    if (step === 1) {
      if (form.mobileNo.length !== 10) { toast.error("Enter a valid 10-digit mobile number"); return false; }
      if (!form.email) { toast.error("Email is required"); return false; }
    }
    return true;
  };

  const handleNext = () => { if (validateStep()) setStep((s) => s + 1); };
  const handleBack = () => setStep((s) => s - 1);

  const handleSubmit = async () => {
    const required: (keyof RegisterRequest)[] = ["gender", "dateOfBirth", "nationalId", "nationality", "country"];
    for (const key of required) {
      if (!form[key]) { toast.error(`${key.replace(/([A-Z])/g, " $1")} is required`); return; }
    }
    setLoading(true);
    try {
      await registerUser(form);
      toast.success("Account created! Please login to set up your TPIN.");
      navigate("/login", { state: { newUser: true } });
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minHeight: "100vh", display: "flex", bgcolor: "#F0F2FA" }}>
      {/* ── Left panel (desktop only) ── */}
      <Box
        sx={{
          display: { xs: "none", md: "flex" },
          flexDirection: "column",
          justifyContent: "center",
          width: "40%",
          background: "linear-gradient(145deg, #0D3B37 0%, #0F766E 40%, #0D9488 100%)",
          px: 6,
          py: 5,
          position: "relative",
          overflow: "hidden",
          flexShrink: 0,
        }}
      >
        <Box sx={{ position: "absolute", top: -60, right: -60, width: 280, height: 280, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.04)", pointerEvents: "none" }} />
        <Box sx={{ position: "absolute", bottom: -80, left: -40, width: 220, height: 220, borderRadius: "50%", bgcolor: "rgba(255,255,255,0.03)", pointerEvents: "none" }} />

        {/* Brand */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 6 }}>
          <Box sx={{ width: 36, height: 36, borderRadius: "10px", bgcolor: "rgba(255,255,255,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Wallet2 size={18} color="#fff" />
          </Box>
          <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1.125rem", color: "#fff" }}>
            DigiWallet
          </Typography>
        </Box>

        <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1.875rem", color: "#fff", lineHeight: 1.2, mb: 1.5, letterSpacing: "-0.02em" }}>
          Start your digital<br />wallet journey.
        </Typography>
        <Typography sx={{ color: "rgba(255,255,255,0.6)", fontSize: "0.875rem", mb: 4, lineHeight: 1.65 }}>
          Join thousands of users managing their money smarter. Takes less than 2 minutes.
        </Typography>

        {FEATURES.map(({ icon: Icon, text }) => (
          <Box key={text} sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.25 }}>
            <Box sx={{ width: 28, height: 28, borderRadius: "7px", bgcolor: "rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <Icon size={14} color="rgba(255,255,255,0.8)" />
            </Box>
            <Typography sx={{ fontSize: "0.8125rem", color: "rgba(255,255,255,0.75)" }}>{text}</Typography>
          </Box>
        ))}

        {/* Step indicator (desktop) */}
        <Box sx={{ mt: 5, display: "flex", flexDirection: "column", gap: 1.25 }}>
          {STEPS.map((label, i) => (
            <Box key={label} sx={{ display: "flex", alignItems: "center", gap: 1.25 }}>
              <Box sx={{
                width: 26, height: 26, borderRadius: "50%", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center",
                bgcolor: i < step ? "rgba(16,185,129,0.25)" : i === step ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.07)",
                border: i === step ? "2px solid rgba(255,255,255,0.5)" : "1px solid rgba(255,255,255,0.15)",
                transition: "all 0.2s",
              }}>
                {i < step
                  ? <CheckCircle2 size={13} color="#6EE7B7" />
                  : <Typography sx={{ fontSize: "0.65rem", fontWeight: 700, color: i === step ? "#fff" : "rgba(255,255,255,0.4)" }}>{i + 1}</Typography>
                }
              </Box>
              <Typography sx={{ fontSize: "0.78rem", color: i === step ? "#fff" : i < step ? "rgba(110,231,183,0.8)" : "rgba(255,255,255,0.4)", fontWeight: i === step ? 600 : 400, transition: "all 0.2s" }}>
                {label}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* ── Right panel ── */}
      <Box sx={{ flex: 1, display: "flex", alignItems: "flex-start", justifyContent: "center", p: { xs: 2, md: 5 }, overflowY: "auto", minHeight: "100vh" }}>
        <Box sx={{ width: "100%", maxWidth: 520, pt: { xs: 2, md: 1 }, pb: 5 }}>
          {/* Mobile brand */}
          <Box sx={{ display: { xs: "flex", md: "none" }, alignItems: "center", gap: 1.5, mb: 4 }}>
            <Box sx={{ width: 32, height: 32, borderRadius: "9px", background: "linear-gradient(135deg, #0D9488, #0F766E)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Wallet2 size={16} color="#fff" />
            </Box>
            <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1.0625rem", color: "#0F172A" }}>DigiWallet</Typography>
          </Box>

          {/* Back button */}
          <Button
            startIcon={<ArrowLeft size={15} />}
            onClick={step === 0 ? () => navigate("/login") : handleBack}
            sx={{ mb: 2.5, color: "#64748B", fontWeight: 600, fontSize: "0.8125rem", "&:hover": { bgcolor: "rgba(0,0,0,0.04)" } }}
          >
            {step === 0 ? "Back to Login" : "Back"}
          </Button>

          {/* Step badge (mobile) */}
          <Box sx={{ display: { xs: "flex", md: "none" }, alignItems: "center", gap: 1, mb: 2 }}>
            {STEPS.map((_, i) => (
              <Box key={i} sx={{ height: 4, flex: 1, borderRadius: 10, bgcolor: i <= step ? "#0D9488" : "rgba(13,148,136,0.15)", transition: "background 0.3s" }} />
            ))}
          </Box>

          {/* Heading */}
          <Box sx={{ mb: 3 }}>
            <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 800, fontSize: "1.5rem", color: "#0F172A", letterSpacing: "-0.02em", mb: 0.5 }}>
              {step === 0 && "Create Account"}
              {step === 1 && "Contact Details"}
              {step === 2 && "Identity Verification"}
            </Typography>
            <Typography sx={{ fontSize: "0.875rem", color: "#64748B" }}>
              {step === 0 && "Step 1 of 3 — Personal information"}
              {step === 1 && "Step 2 of 3 — How we'll reach you"}
              {step === 2 && "Step 3 of 3 — Verify your identity"}
            </Typography>
          </Box>

          {/* ── Step 0: Personal Info ── */}
          {step === 0 && (
            <Paper sx={{ borderRadius: "16px", p: 3, boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
              <SectionHeader icon={User} title="Personal Information" />
              <Grid container spacing={2}>
                <Grid size={6}>
                  <TextField label="First Name *" value={form.firstName} onChange={handleChange("firstName")} fullWidth size="small"
                    slotProps={{ input: { startAdornment: <InputAdornment position="start"><User size={14} color="#94A3B8" /></InputAdornment> } }} />
                </Grid>
                <Grid size={6}>
                  <TextField label="Last Name *" value={form.lastName} onChange={handleChange("lastName")} fullWidth size="small" />
                </Grid>
                <Grid size={12}>
                  <TextField label="Full Name" value={form.fullName} onChange={handleChange("fullName")} fullWidth size="small"
                    slotProps={{ inputLabel: { shrink: !!form.fullName } }}
                    helperText="Auto-filled from first + last name" />
                </Grid>
                <Grid size={12}>
                  <TextField label="Username *" value={form.username} onChange={handleChange("username")} fullWidth size="small"
                    helperText="Unique display name on DigiWallet" />
                </Grid>
              </Grid>
              <Button variant="contained" fullWidth onClick={handleNext} sx={{ mt: 2.5, py: 1.25, fontWeight: 700 }}>
                Continue
              </Button>
            </Paper>
          )}

          {/* ── Step 1: Contact ── */}
          {step === 1 && (
            <Paper sx={{ borderRadius: "16px", p: 3, boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
              <SectionHeader icon={Phone} title="Contact Details" />
              <Grid container spacing={2}>
                <Grid size={3}>
                  <TextField label="Code" value={form.countryCode} onChange={handleChange("countryCode")} fullWidth size="small" />
                </Grid>
                <Grid size={9}>
                  <TextField
                    label="Mobile Number *"
                    value={form.mobileNo}
                    onChange={(e) => setForm((p) => ({ ...p, mobileNo: e.target.value.replace(/\D/g, "").slice(0, 10) }))}
                    slotProps={{ htmlInput: { inputMode: "numeric" }, input: { startAdornment: <InputAdornment position="start"><Phone size={14} color="#94A3B8" /></InputAdornment> } }}
                    fullWidth size="small"
                    helperText="OTP will be sent to this number"
                  />
                </Grid>
                <Grid size={12}>
                  <TextField
                    label="Email Address *"
                    type="email"
                    value={form.email}
                    onChange={handleChange("email")}
                    fullWidth size="small"
                    slotProps={{ input: { startAdornment: <InputAdornment position="start"><Mail size={14} color="#94A3B8" /></InputAdornment> } }}
                  />
                </Grid>
              </Grid>
              <Button variant="contained" fullWidth onClick={handleNext} sx={{ mt: 2.5, py: 1.25, fontWeight: 700 }}>
                Continue
              </Button>
            </Paper>
          )}

          {/* ── Step 2: Identity ── */}
          {step === 2 && (
            <Paper sx={{ borderRadius: "16px", p: 3, boxShadow: "0 2px 16px rgba(0,0,0,0.06)" }}>
              <SectionHeader icon={CreditCard} title="Identity Details" />
              <Grid container spacing={2}>
                <Grid size={6}>
                  <TextField
                    label="Date of Birth *"
                    type="date"
                    value={form.dateOfBirth}
                    onChange={handleChange("dateOfBirth")}
                    fullWidth size="small"
                    slotProps={{ inputLabel: { shrink: true }, input: { startAdornment: <InputAdornment position="start"><Calendar size={14} color="#94A3B8" /></InputAdornment> } }}
                  />
                </Grid>
                <Grid size={6}>
                  <TextField select label="Gender *" value={form.gender} onChange={handleChange("gender")} fullWidth size="small">
                    {GENDERS.map((g) => <MenuItem key={g} value={g}>{g}</MenuItem>)}
                  </TextField>
                </Grid>
                <Grid size={6}>
                  <TextField
                    label="Nationality *"
                    value={form.nationality}
                    onChange={handleChange("nationality")}
                    fullWidth size="small"
                    slotProps={{ input: { startAdornment: <InputAdornment position="start"><Globe size={14} color="#94A3B8" /></InputAdornment> } }}
                  />
                </Grid>
                <Grid size={6}>
                  <TextField label="Country *" value={form.country} onChange={handleChange("country")} fullWidth size="small" />
                </Grid>
                <Grid size={12}>
                  <TextField
                    label="National ID *"
                    value={form.nationalId}
                    onChange={handleChange("nationalId")}
                    fullWidth size="small"
                    slotProps={{ input: { startAdornment: <InputAdornment position="start"><CreditCard size={14} color="#94A3B8" /></InputAdornment> } }}
                    helperText="Aadhaar, Passport, or Government-issued ID"
                  />
                </Grid>
              </Grid>

              <Divider sx={{ my: 2.5, borderColor: "rgba(0,0,0,0.06)" }} />

              {/* Summary strip */}
              <Box sx={{ bgcolor: "#F0FDFA", borderRadius: "10px", p: 1.75, mb: 2.5, border: "1px solid rgba(13,148,136,0.1)" }}>
                <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#0D9488", textTransform: "uppercase", letterSpacing: "0.06em", mb: 1 }}>
                  Account Summary
                </Typography>
                {[
                  { label: "Name",   value: form.fullName || `${form.firstName} ${form.lastName}`.trim() },
                  { label: "Mobile", value: form.mobileNo ? `+91 ${form.mobileNo}` : "—" },
                  { label: "Email",  value: form.email || "—" },
                ].map((row) => (
                  <Box key={row.label} sx={{ display: "flex", justifyContent: "space-between", mb: 0.5 }}>
                    <Typography sx={{ fontSize: "0.75rem", color: "#94A3B8" }}>{row.label}</Typography>
                    <Typography sx={{ fontSize: "0.75rem", fontWeight: 600, color: "#0F172A" }}>{row.value}</Typography>
                  </Box>
                ))}
              </Box>

              <Button
                variant="contained"
                fullWidth
                onClick={handleSubmit}
                disabled={loading}
                sx={{ py: 1.25, fontWeight: 700 }}
              >
                {loading ? <CircularProgress size={20} color="inherit" /> : "Create Account"}
              </Button>
            </Paper>
          )}

          <Typography sx={{ fontSize: "0.8125rem", textAlign: "center", mt: 3, color: "#64748B" }}>
            Already have an account?{" "}
            <Link component={RouterLink} to="/login" sx={{ color: "#0D9488", fontWeight: 700, textDecoration: "none", "&:hover": { textDecoration: "underline" } }}>
              Sign In
            </Link>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default RegisterPage;
