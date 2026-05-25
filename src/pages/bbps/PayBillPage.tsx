import { useState } from "react";
import { Box, Typography, TextField, Button, CircularProgress, Paper, Divider, Chip, Grid } from "@mui/material";
import { ArrowLeft, Receipt, CheckCircle2, XCircle } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import TPINModal from "../../components/common/TPINModal";
import { fetchBill, payBill } from "../../api/bbps.api";
import { getWalletByUser } from "../../api/wallet.api";
import useAppStore from "../../store/useAppStore";
import { BillDetails } from "../../types";
import { format, parseISO } from "date-fns";

type Step = "input" | "bill" | "success" | "failed";

const fmt = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(amount);

function PayBillPage() {
  const { providerId } = useParams<{ providerId: string }>();
  const navigate = useNavigate();
  const { userId, walletId, setWallet } = useAppStore();
  const [step, setStep] = useState<Step>("input");
  const [consumerNumber, setConsumerNumber] = useState("");
  const [billDetails, setBillDetails] = useState<BillDetails | null>(null);
  const [fetchLoading, setFetchLoading] = useState(false);
  const [showTpin, setShowTpin] = useState(false);
  const [payLoading, setPayLoading] = useState(false);
  const [resultTxId, setResultTxId] = useState("");

  const handleFetchBill = async () => {
    if (!consumerNumber || !providerId) return;
    setFetchLoading(true);
    try {
      const res = await fetchBill({ providerId, consumerNumber });
      setBillDetails(res.data.data ?? res.data);
      setStep("bill");
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Failed to fetch bill");
    } finally {
      setFetchLoading(false);
    }
  };

  const handleVerified = async () => {
    if (!userId || !walletId || !providerId || !billDetails) return;
    setPayLoading(true);
    try {
      const res = await payBill({ userId, walletId, providerId, consumerNumber, amount: billDetails.billAmount });
      setResultTxId(res.data.data?.transactionId ?? res.data?.transactionId ?? "");
      const walletRes = await getWalletByUser(userId);
      setWallet(walletRes.data.data ?? walletRes.data);
      setStep("success");
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Payment failed");
      setStep("failed");
    } finally {
      setPayLoading(false);
    }
  };

  let dueDateStr = "";
  try { if (billDetails?.dueDate) dueDateStr = format(parseISO(billDetails.dueDate), "dd MMM yyyy"); } catch { dueDateStr = billDetails?.dueDate ?? ""; }
  const isDueOverdue = billDetails?.dueDate ? new Date(billDetails.dueDate) < new Date() : false;

  return (
    <Box sx={{ maxWidth: 560, mx: "auto" }}>
      {step !== "success" && step !== "failed" && (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
          <Button startIcon={<ArrowLeft size={15} />} onClick={() => step === "input" ? navigate(-1) : setStep("input")} sx={{ color: "text.secondary", minWidth: 0, p: 0.5 }}>
            Back
          </Button>
          <Typography sx={{ fontWeight: 700, fontSize: "1.125rem", color: "text.primary" }}>Pay Bill</Typography>
        </Box>
      )}

      {step === "input" && (
        <Paper>
          <Box sx={{ px: 2.5, py: 1.5, bgcolor: "#F0FDFA", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
            <Typography variant="caption" color="text.secondary">Provider</Typography>
            <Typography sx={{ fontWeight: 700, fontSize: "0.9375rem", color: "primary.main" }}>{providerId}</Typography>
          </Box>
          <Box sx={{ p: 2.5, display: "flex", flexDirection: "column", gap: 1.5 }}>
            <TextField label="Consumer / Account Number *" value={consumerNumber} onChange={(e) => setConsumerNumber(e.target.value)} fullWidth size="small" />
            <Button
              variant="contained"
              fullWidth
              onClick={handleFetchBill}
              disabled={fetchLoading || !consumerNumber}
              startIcon={fetchLoading ? <CircularProgress size={16} color="inherit" /> : <Receipt size={15} />}
              sx={{ py: 1.25 }}
            >
              Fetch Bill Details
            </Button>
          </Box>
        </Paper>
      )}

      {step === "bill" && billDetails && (
        <Paper>
          <Box sx={{ px: 2.5, py: 1.5 }}>
            <Typography sx={{ fontWeight: 700, fontSize: "0.9rem", mb: 1.5 }}>Bill Details</Typography>
            <Grid container spacing={1.5}>
              {[
                ["Consumer Name", billDetails.consumerName],
                ["Consumer No.", consumerNumber],
                ["Bill Period", billDetails.billPeriod ?? "—"],
              ].map(([label, value]) => (
                <Grid size={12} key={label}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <Typography variant="caption" color="text.secondary">{label}</Typography>
                    <Typography sx={{ fontWeight: 600, fontSize: "0.8125rem" }}>{value}</Typography>
                  </Box>
                </Grid>
              ))}
              <Grid size={12}>
                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Typography variant="caption" color="text.secondary">Due Date</Typography>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.75 }}>
                    <Typography sx={{ fontWeight: 600, fontSize: "0.8125rem" }}>{dueDateStr || "—"}</Typography>
                    {isDueOverdue && <Chip label="Overdue" color="error" size="small" />}
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </Box>
          <Divider />
          <Box sx={{ px: 2.5, py: 2, bgcolor: "#F0FDFA", textAlign: "center" }}>
            <Typography variant="caption" color="text.secondary">Amount Due</Typography>
            <Typography sx={{ fontWeight: 800, fontSize: "2.25rem", letterSpacing: "-0.02em", color: "primary.main", lineHeight: 1.1 }}>
              {fmt(billDetails.billAmount)}
            </Typography>
          </Box>
          <Box sx={{ px: 2.5, pb: 2.5 }}>
            <Button variant="contained" fullWidth onClick={() => setShowTpin(true)} disabled={payLoading} sx={{ py: 1.25 }}>
              {payLoading ? <CircularProgress size={18} color="inherit" /> : `Pay ${fmt(billDetails.billAmount)}`}
            </Button>
          </Box>
        </Paper>
      )}

      {step === "success" && (
        <Paper sx={{ textAlign: "center", py: 4, px: 3 }}>
          <Box sx={{ width: 68, height: 68, borderRadius: "50%", bgcolor: "rgba(16,185,129,0.1)", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2, border: "1px solid rgba(16,185,129,0.2)" }}>
            <CheckCircle2 size={32} color="#10B981" />
          </Box>
          <Typography sx={{ fontWeight: 700, fontSize: "1.25rem", color: "success.main", mb: 0.5 }}>Payment Successful</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 0.5 }}>
            {fmt(billDetails?.billAmount ?? 0)} paid for consumer {consumerNumber}
          </Typography>
          {resultTxId && <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 3 }}>Ref: {resultTxId}</Typography>}
          <Button variant="contained" onClick={() => navigate("/dashboard")} sx={{ px: 4, py: 1 }}>Back to Dashboard</Button>
        </Paper>
      )}

      {step === "failed" && (
        <Paper sx={{ textAlign: "center", py: 4, px: 3 }}>
          <Box sx={{ width: 68, height: 68, borderRadius: "50%", bgcolor: "rgba(244,63,94,0.08)", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 2, border: "1px solid rgba(244,63,94,0.18)" }}>
            <XCircle size={32} color="#F43F5E" />
          </Box>
          <Typography sx={{ fontWeight: 700, fontSize: "1.25rem", color: "error.main", mb: 0.5 }}>Payment Failed</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>Please try again or contact support</Typography>
          <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center" }}>
            <Button variant="outlined" onClick={() => setStep("bill")}>Try Again</Button>
            <Button variant="contained" onClick={() => navigate("/dashboard")}>Go Home</Button>
          </Box>
        </Paper>
      )}

      <TPINModal isOpen={showTpin} onClose={() => setShowTpin(false)} onVerified={handleVerified} />
    </Box>
  );
}

export default PayBillPage;
