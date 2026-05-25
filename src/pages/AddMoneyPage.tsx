import { useState } from "react";
import { Box, Typography, TextField, Button, CircularProgress, Chip, InputAdornment, Paper, Divider, Grid } from "@mui/material";
import { ArrowLeft, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import TPINModal from "../components/common/TPINModal";
import { loadMoney } from "../api/transaction.api";
import { getWalletByUser } from "../api/wallet.api";
import useAppStore from "../store/useAppStore";

const QUICK_AMOUNTS = [500, 1000, 2000, 5000];

function AddMoneyPage() {
  const navigate = useNavigate();
  const { userId, walletId, setWallet, wallet } = useAppStore();
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [showTpin, setShowTpin] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleProceed = () => {
    if (!amount || Number(amount) <= 0) { toast.error("Enter a valid amount"); return; }
    setShowTpin(true);
  };

  const handleVerified = async () => {
    if (!walletId || !userId) return;
    setLoading(true);
    try {
      await loadMoney({ walletId, userId, amount: Number(amount), currency: "INR", description: description || "Add money" });
      const res = await getWalletByUser(userId);
      setWallet(res.data.data ?? res.data);
      toast.success(`₹${Number(amount).toLocaleString("en-IN")} added successfully!`);
      navigate("/dashboard");
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Transaction failed");
    } finally {
      setLoading(false);
    }
  };

  const fmt = (n: number) =>
    new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  return (
    <Grid container spacing={2.5} sx={{ alignItems: "flex-start" }}>
      <Grid size={{ xs: 12, md: 6 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <Button startIcon={<ArrowLeft size={15} />} onClick={() => navigate(-1)} sx={{ color: "text.secondary", minWidth: 0, p: 0.5 }} />
          <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#0F172A" }}>Add Money</Typography>
        </Box>

        <Paper>
          <Box sx={{ px: 2.5, py: 1.5, bgcolor: "#F0FDFA", borderBottom: "1px solid rgba(0,0,0,0.07)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="caption" color="text.secondary">Current Balance</Typography>
            <Typography sx={{ fontWeight: 700, color: "primary.main" }}>
              {wallet ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(wallet.balance) : "—"}
            </Typography>
          </Box>

          <Box sx={{ p: 2.5 }}>
            <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.75, fontWeight: 600 }}>Amount</Typography>
            <TextField
              value={amount}
              onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))}
              slotProps={{
                htmlInput: { inputMode: "numeric" },
                input: {
                  startAdornment: <InputAdornment position="start">
                    <Typography sx={{ fontWeight: 700, fontSize: "1.375rem", color: "text.secondary", lineHeight: 1 }}>₹</Typography>
                  </InputAdornment>
                },
              }}
              placeholder="0"
              fullWidth
              sx={{ mb: 1.5, "& input": { fontSize: "1.5rem", fontWeight: 700, py: 1.25 } }}
            />

            <Box sx={{ display: "flex", gap: 0.75, mb: 2 }}>
              {QUICK_AMOUNTS.map((q) => (
                <Chip
                  key={q}
                  label={fmt(q)}
                  onClick={() => setAmount(String(q))}
                  variant={amount === String(q) ? "filled" : "outlined"}
                  color={amount === String(q) ? "primary" : "default"}
                  size="small"
                  sx={{ cursor: "pointer", flex: 1, fontSize: "0.7rem" }}
                />
              ))}
            </Box>

            <TextField
              label="Description (optional)"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              fullWidth size="small"
              sx={{ mb: 2 }}
            />

            <Button
              variant="contained"
              fullWidth
              onClick={handleProceed}
              disabled={loading || !amount || Number(amount) <= 0}
              startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <Plus size={15} />}
              sx={{ py: 1.25 }}
            >
              {amount && Number(amount) > 0 ? `Add ₹${Number(amount).toLocaleString("en-IN")}` : "Add Money"}
            </Button>
          </Box>
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, md: 6 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <Typography sx={{ fontWeight: 700, fontSize: "1.125rem", color: "transparent" }}>.</Typography>
        </Box>
        <Paper sx={{ p: 2.5 }}>
          <Typography sx={{ fontWeight: 700, fontSize: "0.9rem", mb: 1.5 }}>How it works</Typography>
          <Divider sx={{ mb: 1.5 }} />
          {[
            { step: "1", title: "Enter amount", desc: "Choose how much you want to add to your wallet" },
            { step: "2", title: "Verify with TPIN", desc: "Confirm with your 4-digit transaction PIN" },
            { step: "3", title: "Money added instantly", desc: "Funds reflect immediately in your wallet" },
          ].map((item) => (
            <Box key={item.step} sx={{ display: "flex", gap: 1.5, mb: 1.5, "&:last-child": { mb: 0 } }}>
              <Box sx={{ width: 26, height: 26, borderRadius: "50%", bgcolor: "rgba(13,148,136,0.1)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: "1px solid rgba(13,148,136,0.2)" }}>
                <Typography sx={{ fontSize: "0.7rem", fontWeight: 700, color: "primary.main" }}>{item.step}</Typography>
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 600, fontSize: "0.8125rem" }}>{item.title}</Typography>
                <Typography variant="caption" color="text.secondary">{item.desc}</Typography>
              </Box>
            </Box>
          ))}
        </Paper>
      </Grid>

      <TPINModal isOpen={showTpin} onClose={() => setShowTpin(false)} onVerified={handleVerified} />
    </Grid>
  );
}

export default AddMoneyPage;
