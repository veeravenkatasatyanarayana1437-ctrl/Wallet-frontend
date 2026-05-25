import { useState, useEffect } from "react";
import { Box, Typography, TextField, Button, CircularProgress, Tabs, Tab, Paper, MenuItem, InputAdornment, Divider, Grid } from "@mui/material";
import { ArrowLeft, ArrowUpRight, Info } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import TPINModal from "../components/common/TPINModal";
import { walletTransfer, bankTransfer } from "../api/transaction.api";
import { getWalletByUser } from "../api/wallet.api";
import { getBeneficiariesByUser } from "../api/beneficiary.api";
import useAppStore from "../store/useAppStore";
import { BeneficiaryDTO } from "../types";

function TransferPage() {
  const navigate = useNavigate();
  const { userId, walletId, setWallet, wallet } = useAppStore();
  const [tab, setTab] = useState(0);
  const [showTpin, setShowTpin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [beneficiaries, setBeneficiaries] = useState<BeneficiaryDTO[]>([]);
  const [receiverWalletId, setReceiverWalletId] = useState("");
  const [wAmount, setWAmount] = useState("");
  const [wDesc, setWDesc] = useState("");
  const [selectedBenef, setSelectedBenef] = useState("");
  const [bankAccount, setBankAccount] = useState("");
  const [bankId, setBankId] = useState("");
  const [bAmount, setBAmount] = useState("");
  const [bDesc, setBDesc] = useState("");

  useEffect(() => {
    if (userId) getBeneficiariesByUser(userId).then((r) => setBeneficiaries(r.data.data ?? r.data ?? [])).catch(() => {});
  }, [userId]);

  const handleBeneficiarySelect = (id: string) => {
    setSelectedBenef(id);
    const b = beneficiaries.find((b) => b.beneficiaryId === id);
    if (b) { setBankAccount(b.bankAccountNumber); setBankId(b.ifscCode); }
  };

  const handleProceed = () => {
    if (tab === 0 && (!receiverWalletId || !wAmount)) { toast.error("Fill all required fields"); return; }
    if (tab === 1 && (!bankAccount || !bankId || !bAmount)) { toast.error("Fill all required fields"); return; }
    setShowTpin(true);
  };

  const handleVerified = async () => {
    if (!walletId || !userId) return;
    setLoading(true);
    try {
      if (tab === 0) await walletTransfer({ senderWalletId: walletId, receiverWalletId, userId, amount: Number(wAmount), description: wDesc });
      else await bankTransfer({ senderWalletId: walletId, userId, bankAccountNumber: bankAccount, bankId, amount: Number(bAmount), description: bDesc });
      const res = await getWalletByUser(userId);
      setWallet(res.data.data ?? res.data);
      toast.success("Transfer successful!");
      navigate("/dashboard");
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Transfer failed");
    } finally {
      setLoading(false);
    }
  };

  const currentAmt = tab === 0 ? wAmount : bAmount;

  return (
    <Grid container spacing={2.5} sx={{ alignItems: "flex-start" }}>
      <Grid size={{ xs: 12, md: 7 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <Button startIcon={<ArrowLeft size={15} />} onClick={() => navigate(-1)} sx={{ color: "text.secondary", minWidth: 0, p: 0.5 }} />
          <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#0F172A" }}>Transfer Money</Typography>
        </Box>

        <Paper sx={{ overflow: "hidden" }}>
          <Box sx={{ px: 2.5, py: 1.5, bgcolor: "#F0FDFA", borderBottom: "1px solid rgba(0,0,0,0.07)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Typography variant="caption" color="text.secondary">Available Balance</Typography>
            <Typography sx={{ fontWeight: 700, color: "primary.main" }}>
              {wallet ? new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR" }).format(wallet.balance) : "—"}
            </Typography>
          </Box>

          <Tabs value={tab} onChange={(_, v) => { setTab(v); setSelectedBenef(""); }} variant="fullWidth" sx={{ borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
            <Tab label="Wallet Transfer" />
            <Tab label="Bank Transfer" />
          </Tabs>

          <Box sx={{ p: 2.5, display: "flex", flexDirection: "column", gap: 1.5 }}>
            {tab === 0 ? (
              <>
                <TextField label="Receiver Wallet ID *" value={receiverWalletId} onChange={(e) => setReceiverWalletId(e.target.value)} fullWidth size="small" />
                <TextField
                  label="Amount *"
                  value={wAmount}
                  onChange={(e) => setWAmount(e.target.value.replace(/\D/g, ""))}
                  slotProps={{ htmlInput: { inputMode: "numeric" }, input: { startAdornment: <InputAdornment position="start">₹</InputAdornment> } }}
                  fullWidth size="small"
                />
                <TextField label="Description" value={wDesc} onChange={(e) => setWDesc(e.target.value)} fullWidth size="small" />
              </>
            ) : (
              <>
                {beneficiaries.length > 0 && (
                  <TextField select label="Select Saved Beneficiary" value={selectedBenef} onChange={(e) => handleBeneficiarySelect(e.target.value)} fullWidth size="small">
                    <MenuItem value=""><em>Enter manually</em></MenuItem>
                    {beneficiaries.map((b) => (
                      <MenuItem key={b.beneficiaryId} value={b.beneficiaryId}>
                        {b.name} — {b.bankName} (••{b.bankAccountNumber.slice(-4)})
                      </MenuItem>
                    ))}
                  </TextField>
                )}
                <TextField label="Bank Account Number *" value={bankAccount} onChange={(e) => setBankAccount(e.target.value)} fullWidth size="small" />
                <TextField label="IFSC Code *" value={bankId} onChange={(e) => setBankId(e.target.value)} fullWidth size="small" />
                <TextField
                  label="Amount *"
                  value={bAmount}
                  onChange={(e) => setBAmount(e.target.value.replace(/\D/g, ""))}
                  slotProps={{ htmlInput: { inputMode: "numeric" }, input: { startAdornment: <InputAdornment position="start">₹</InputAdornment> } }}
                  fullWidth size="small"
                />
                <TextField label="Description" value={bDesc} onChange={(e) => setBDesc(e.target.value)} fullWidth size="small" />
              </>
            )}

            <Button
              variant="contained"
              fullWidth
              onClick={handleProceed}
              disabled={loading}
              startIcon={loading ? <CircularProgress size={16} color="inherit" /> : <ArrowUpRight size={15} />}
              sx={{ py: 1.25, mt: 0.5 }}
            >
              {currentAmt && Number(currentAmt) > 0 ? `Transfer ₹${Number(currentAmt).toLocaleString("en-IN")}` : "Transfer"}
            </Button>
          </Box>
        </Paper>
      </Grid>

      <Grid size={{ xs: 12, md: 5 }}>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <Typography sx={{ fontWeight: 700, fontSize: "1.125rem", color: "transparent" }}>.</Typography>
        </Box>
        <Paper sx={{ p: 2.5 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 1.5 }}>
            <Info size={15} color="#0D9488" />
            <Typography sx={{ fontWeight: 700, fontSize: "0.9rem" }}>Transfer Guidelines</Typography>
          </Box>
          <Divider sx={{ mb: 1.5 }} />
          {tab === 0 ? (
            <>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>
                · Instant transfers within DigiWallet network
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>
                · Enter the exact Wallet ID of the recipient
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                · Minimum transfer amount: ₹1
              </Typography>
            </>
          ) : (
            <>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>
                · Bank transfers take 1-3 business days
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>
                · IFSC code is an 11-character alphanumeric code
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 1 }}>
                · Save beneficiaries for faster future transfers
              </Typography>
              <Typography variant="caption" color="text.secondary" sx={{ display: "block" }}>
                · Double-check the account number before proceeding
              </Typography>
            </>
          )}
        </Paper>
      </Grid>

      <TPINModal isOpen={showTpin} onClose={() => setShowTpin(false)} onVerified={handleVerified} />
    </Grid>
  );
}

export default TransferPage;
