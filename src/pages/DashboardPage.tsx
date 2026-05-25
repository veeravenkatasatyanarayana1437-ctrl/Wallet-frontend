import { useEffect, useState } from "react";
import { Box, Typography, Grid, Paper, Button, Divider, Chip } from "@mui/material";
import {
  Zap, Droplets, Flame, Tv, Signal, Smartphone, Shield, Tag,
  Send, History, Plus, ChevronRight,
  TrendingUp, TrendingDown, Wallet, Activity,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import WalletCard from "../components/common/WalletCard";
import TransactionItem from "../components/common/TransactionItem";
import { WalletCardSkeleton, ListSkeleton, StatCardSkeleton } from "../components/common/SkeletonLoader";
import { getWalletByUser } from "../api/wallet.api";
import { getTransactionsByUser } from "../api/transaction.api";
import useAppStore from "../store/useAppStore";
import { TransactionDTO } from "../types";

const BBPS_CATS = [
  { code: "ELECTRICITY", label: "Electricity", icon: Zap, color: "#F59E0B" },
  { code: "WATER", label: "Water", icon: Droplets, color: "#3B82F6" },
  { code: "GAS", label: "Gas", icon: Flame, color: "#F97316" },
  { code: "DTH", label: "DTH", icon: Tv, color: "#8B5CF6" },
  { code: "BROADBAND", label: "Internet", icon: Signal, color: "#06B6D4" },
  { code: "MOBILE_POSTPAID", label: "Mobile", icon: Smartphone, color: "#10B981" },
  { code: "INSURANCE", label: "Insurance", icon: Shield, color: "#6366F1" },
  { code: "FASTAG", label: "FASTag", icon: Tag, color: "#EF4444" },
];

const QUICK = [
  { label: "Add Money", icon: Plus, path: "/add-money", color: "#0D9488", bg: "linear-gradient(135deg, #CCFBF1, #F0FDFA)" },
  { label: "Send Money", icon: Send, path: "/transfer", color: "#0EA5E9", bg: "linear-gradient(135deg, #E0F2FE, #F0F9FF)" },
  { label: "Pay Bills", icon: Zap, path: "/bbps", color: "#F59E0B", bg: "linear-gradient(135deg, #FEF3C7, #FFFBEB)" },
  { label: "History", icon: History, path: "/transactions", color: "#10B981", bg: "linear-gradient(135deg, #D1FAE5, #ECFDF5)" },
];

function StatCard({ icon: Icon, label, value, sub, color, trend }: {
  icon: React.ElementType; label: string; value: string; sub?: string; color: string; trend?: "up" | "down" | "neutral";
}) {
  return (
    <Paper
      sx={{
        p: 2.5,
        borderRadius: "16px",
        display: "flex",
        flexDirection: "column",
        gap: 1,
        transition: "all 0.25s ease",
        "&:hover": { transform: "translateY(-2px)", boxShadow: "0 8px 24px rgba(0,0,0,0.1)" },
      }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <Box sx={{ width: 42, height: 42, borderRadius: "12px", bgcolor: `${color}18`, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${color}22` }}>
          <Icon size={19} color={color} />
        </Box>
        {trend && trend !== "neutral" && (
          <Box sx={{ display: "flex", alignItems: "center", gap: 0.25, bgcolor: trend === "up" ? "#D1FAE5" : "#FEE2E2", borderRadius: "6px", px: 0.75, py: 0.25 }}>
            {trend === "up" ? <TrendingUp size={11} color="#059669" /> : <TrendingDown size={11} color="#DC2626" />}
            <Typography sx={{ fontSize: "0.62rem", fontWeight: 700, color: trend === "up" ? "#059669" : "#DC2626" }}>
              {trend === "up" ? "Active" : "Review"}
            </Typography>
          </Box>
        )}
      </Box>
      <Box>
        <Typography sx={{ fontSize: "0.7rem", color: "#94A3B8", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.06em", mb: 0.25 }}>
          {label}
        </Typography>
        <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.375rem", color: "#0F172A", lineHeight: 1.1 }}>
          {value}
        </Typography>
        {sub && <Typography sx={{ fontSize: "0.7rem", color: "#94A3B8", mt: 0.25 }}>{sub}</Typography>}
      </Box>
    </Paper>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { userId, wallet, setWallet } = useAppStore();
  const [transactions, setTransactions] = useState<TransactionDTO[]>([]);
  const [walletLoading, setWalletLoading] = useState(true);
  const [txLoading, setTxLoading] = useState(true);

  useEffect(() => {
    if (!userId) return;
    getWalletByUser(userId)
      .then((r) => setWallet(r.data.data ?? r.data))
      .catch(() => toast.error("Failed to load wallet"))
      .finally(() => setWalletLoading(false));
    getTransactionsByUser(userId)
      .then((r) => setTransactions((r.data.data ?? r.data ?? []).slice(0, 6)))
      .catch(() => {})
      .finally(() => setTxLoading(false));
  }, [userId, setWallet]);

  const isCredit = (t: TransactionDTO) =>
    t.type === "LOAD_MONEY" ||
    t.type === "CREDIT" ||
    (t.type === "WALLET_TO_WALLET" && t.receiverWalletId != null && t.receiverWalletId === wallet?.walletId);

  const credits = transactions.filter(isCredit);
  const debits = transactions.filter((t) => !isCredit(t));
  const fmt = (n: number) => new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(n);

  return (
    <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr", xl: "1fr 360px" }, gap: 2.5, alignItems: "start" }}>
      {/* ====== LEFT COLUMN ====== */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        {/* Wallet Card */}
        {walletLoading ? <WalletCardSkeleton /> : <WalletCard wallet={wallet} />}

        {/* Stats row */}
        <Grid container spacing={2}>
          {walletLoading ? (
            [0,1,2].map((i) => <Grid size={4} key={i}><StatCardSkeleton /></Grid>)
          ) : (
            <>
              <Grid size={{ xs: 12, sm: 4 }}>
                <StatCard
                  icon={Wallet}
                  label="Current Balance"
                  value={fmt(wallet?.balance ?? 0)}
                  sub="Available to use"
                  color="#0D9488"
                  trend="up"
                />
              </Grid>
              <Grid size={{ xs: 6, sm: 4 }}>
                <StatCard
                  icon={TrendingUp}
                  label="Total Received"
                  value={fmt(credits.reduce((s, t) => s + t.amount, 0))}
                  sub={`${credits.length} credit(s)`}
                  color="#10B981"
                  trend="neutral"
                />
              </Grid>
              <Grid size={{ xs: 6, sm: 4 }}>
                <StatCard
                  icon={Activity}
                  label="Total Spent"
                  value={fmt(debits.reduce((s, t) => s + t.amount, 0))}
                  sub={`${debits.length} debit(s)`}
                  color="#F59E0B"
                  trend="neutral"
                />
              </Grid>
            </>
          )}
        </Grid>

        {/* Recent Transactions */}
        <Paper sx={{ borderRadius: "16px", overflow: "hidden" }}>
          <Box sx={{ px: 2.5, py: 2, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
            <Box>
              <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#0F172A" }}>
                Recent Transactions
              </Typography>
              <Typography sx={{ fontSize: "0.72rem", color: "#94A3B8" }}>
                Latest activity on your wallet
              </Typography>
            </Box>
            <Button
              size="small"
              endIcon={<ChevronRight size={14} />}
              onClick={() => navigate("/transactions")}
              sx={{ color: "#0D9488", fontWeight: 600, fontSize: "0.78rem" }}
            >
              View all
            </Button>
          </Box>
          {txLoading ? (
            <Box sx={{ py: 1 }}><ListSkeleton count={4} /></Box>
          ) : transactions.length === 0 ? (
            <Box sx={{ textAlign: "center", py: 5 }}>
              <Typography sx={{ fontSize: "0.875rem", color: "#94A3B8", mb: 1.5 }}>No transactions yet</Typography>
              <Button variant="contained" size="small" onClick={() => navigate("/add-money")}>
                Add Money to Start
              </Button>
            </Box>
          ) : (
            <Box sx={{ py: 0.75 }}>
              {transactions.map((tx, idx) => (
                <Box key={tx.transactionId}>
                  {idx > 0 && <Divider sx={{ mx: 2, borderColor: "rgba(0,0,0,0.05)" }} />}
                  <TransactionItem tx={tx} onClick={() => navigate("/transactions")} />
                </Box>
              ))}
            </Box>
          )}
        </Paper>
      </Box>

      {/* ====== RIGHT COLUMN ====== */}
      <Box sx={{ display: "flex", flexDirection: "column", gap: 2.5 }}>
        {/* Quick Actions */}
        <Paper sx={{ borderRadius: "16px", p: 2.5 }}>
          <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#0F172A", mb: 2 }}>
            Quick Actions
          </Typography>
          <Grid container spacing={1.5}>
            {QUICK.map((q) => {
              const Icon = q.icon;
              return (
                <Grid size={6} key={q.label}>
                  <Box
                    onClick={() => navigate(q.path)}
                    sx={{
                      p: 1.75,
                      borderRadius: "12px",
                      background: q.bg,
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                      border: "1px solid rgba(0,0,0,0.05)",
                      transition: "all 0.2s ease",
                      "&:hover": { transform: "translateY(-2px)", boxShadow: "0 4px 16px rgba(0,0,0,0.1)" },
                    }}
                  >
                    <Box sx={{ width: 34, height: 34, borderRadius: "10px", bgcolor: "rgba(255,255,255,0.7)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Icon size={17} color={q.color} />
                    </Box>
                    <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#0F172A" }}>
                      {q.label}
                    </Typography>
                  </Box>
                </Grid>
              );
            })}
          </Grid>
        </Paper>

        {/* Pay Bills */}
        <Paper sx={{ borderRadius: "16px", overflow: "hidden" }}>
          <Box sx={{ px: 2.5, py: 2, display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid rgba(0,0,0,0.06)" }}>
            <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#0F172A" }}>
              Pay Bills
            </Typography>
            <Button size="small" endIcon={<ChevronRight size={14} />} onClick={() => navigate("/bbps")}
              sx={{ color: "#0D9488", fontWeight: 600, fontSize: "0.72rem" }}>
              All
            </Button>
          </Box>
          <Box sx={{ p: 1.5 }}>
            <Grid container spacing={0.5}>
              {BBPS_CATS.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Grid size={3} key={cat.code}>
                    <Box
                      onClick={() => navigate(`/bbps/${cat.code}`)}
                      sx={{
                        display: "flex", flexDirection: "column", alignItems: "center", gap: 0.75,
                        py: 1.5, borderRadius: "10px", cursor: "pointer",
                        "&:hover": { bgcolor: "#F8FDFC" }, transition: "background 0.15s",
                      }}
                    >
                      <Box sx={{ width: 36, height: 36, borderRadius: "10px", bgcolor: `${cat.color}15`, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${cat.color}20` }}>
                        <Icon size={16} color={cat.color} />
                      </Box>
                      <Typography sx={{ fontSize: "0.6rem", fontWeight: 600, color: "#64748B", textAlign: "center", lineHeight: 1.2 }}>
                        {cat.label}
                      </Typography>
                    </Box>
                  </Grid>
                );
              })}
            </Grid>
          </Box>
        </Paper>

        {/* Account Summary */}
        <Paper sx={{ borderRadius: "16px", p: 2.5 }}>
          <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "0.9375rem", color: "#0F172A", mb: 1.75 }}>
            Account Summary
          </Typography>
          {[
            { label: "Wallet Status", value: wallet?.status ?? "—", chip: true },
            { label: "Wallet ID", value: wallet ? `••••${wallet.walletId.slice(-8)}` : "—", chip: false },
            { label: "Total Transactions", value: `${transactions.length}`, chip: false },
          ].map((row, idx) => (
            <Box key={row.label}>
              {idx > 0 && <Divider sx={{ my: 1.25, borderColor: "rgba(0,0,0,0.06)" }} />}
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <Typography sx={{ fontSize: "0.78rem", color: "#94A3B8", fontWeight: 500 }}>{row.label}</Typography>
                {row.chip ? (
                  <Chip label={row.value} size="small" color="success" sx={{ height: 20, fontSize: "0.62rem" }} />
                ) : (
                  <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#0F172A", fontFamily: row.label === "Wallet ID" ? "monospace" : "inherit" }}>
                    {row.value}
                  </Typography>
                )}
              </Box>
            </Box>
          ))}
        </Paper>
      </Box>
    </Box>
  );
}
