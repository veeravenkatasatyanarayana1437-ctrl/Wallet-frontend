import { useEffect, useState } from "react";
import {
  Box, Typography, TextField, InputAdornment, Dialog, DialogTitle, DialogContent,
  DialogActions, Button, Chip, Divider, Paper, Select, MenuItem, FormControl,
  InputLabel, Breadcrumbs, Link,
} from "@mui/material";
import { Search, ChevronRight } from "lucide-react";
import { format, parseISO, isToday, isYesterday } from "date-fns";
import toast from "react-hot-toast";
import TransactionItem from "../components/common/TransactionItem";
import { ListSkeleton } from "../components/common/SkeletonLoader";
import { getTransactionsByUser } from "../api/transaction.api";
import { getBBPSHistoryByUser } from "../api/bbps.api";
import useAppStore from "../store/useAppStore";
import { TransactionDTO, BBPSHistoryItem } from "../types";

type CombinedItem = (TransactionDTO | BBPSHistoryItem) & { _type: "tx" | "bbps" };
type FilterMode = "all" | "credits" | "debits";

const fmtAmount = (amount: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(amount);

function formatGroupDate(dateStr: string): string {
  try {
    const d = parseISO(dateStr);
    if (isToday(d)) return "Today";
    if (isYesterday(d)) return "Yesterday";
    return format(d, "dd MMM yyyy");
  } catch {
    return dateStr;
  }
}

function TransactionsPage() {
  const userId = useAppStore((s) => s.userId);
  const walletId = useAppStore((s) => s.walletId);
  const [items, setItems] = useState<CombinedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<FilterMode>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<CombinedItem | null>(null);

  useEffect(() => {
    if (!userId) return;
    Promise.all([
      getTransactionsByUser(userId).then((r) => r.data.data ?? r.data ?? []),
      getBBPSHistoryByUser(userId).then((r) => r.data.data ?? r.data ?? []).catch(() => []),
    ])
      .then(([txs, bbps]) => {
        const combined: CombinedItem[] = [
          ...(txs as TransactionDTO[]).map((t) => ({ ...t, _type: "tx" as const })),
          ...(bbps as BBPSHistoryItem[]).map((b) => ({ ...b, _type: "bbps" as const, transactionId: b.id, type: "BBPS", description: b.providerName })),
        ].sort((a, b) => ((b as TransactionDTO).createdAt ?? "").localeCompare((a as TransactionDTO).createdAt ?? ""));
        setItems(combined);
      })
      .catch(() => toast.error("Failed to load transactions"))
      .finally(() => setLoading(false));
  }, [userId]);

  const filtered = items.filter((item) => {
    const tx = item as TransactionDTO;
    const matchesSearch = search
      ? (tx.description ?? "").toLowerCase().includes(search.toLowerCase()) ||
        (tx.type ?? "").toLowerCase().includes(search.toLowerCase()) ||
        (tx.transactionId ?? "").toLowerCase().includes(search.toLowerCase())
      : true;
    const isCredit =
      tx.type === "LOAD_MONEY" ||
      tx.type === "CREDIT" ||
      (tx.type === "WALLET_TO_WALLET" && tx.receiverWalletId != null && tx.receiverWalletId === walletId);
    if (filter === "credits") return matchesSearch && isCredit;
    if (filter === "debits") return matchesSearch && !isCredit;
    return matchesSearch;
  });

  // Group by date
  const grouped: Array<{ dateLabel: string; rawDate: string; items: CombinedItem[] }> = [];
  filtered.forEach((item) => {
    const tx = item as TransactionDTO;
    let rawDate = "";
    try { rawDate = format(parseISO(tx.createdAt), "dd MMM yyyy"); } catch { rawDate = tx.createdAt ?? ""; }
    const existing = grouped.find((g) => g.rawDate === rawDate);
    if (existing) {
      existing.items.push(item);
    } else {
      grouped.push({ dateLabel: formatGroupDate(tx.createdAt), rawDate, items: [item] });
    }
  });

  return (
    <Box>
      {/* Breadcrumb */}
      <Breadcrumbs
        separator={<ChevronRight size={13} color="#94A3B8" />}
        sx={{ mb: 1.5 }}
      >
        <Link href="/dashboard" underline="hover" sx={{ fontSize: "0.78rem", color: "#94A3B8", fontWeight: 500 }}>
          Home
        </Link>
        <Typography sx={{ fontSize: "0.78rem", color: "#64748B", fontWeight: 600 }}>
          Transaction History
        </Typography>
      </Breadcrumbs>

      {/* Page header */}
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#0F172A" }}>
          Transaction History
        </Typography>
        <Typography sx={{ fontSize: "0.75rem", color: "#94A3B8", fontWeight: 500 }}>
          {filtered.length} transactions
        </Typography>
      </Box>

      {/* Search + Filter bar */}
      <Paper sx={{ mb: 2 }}>
        <Box sx={{ px: 2.5, py: 1.75, display: "flex", gap: 2, alignItems: "center", flexWrap: "wrap" }}>
          <TextField
            placeholder="Search by description, type, or TXN ID…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <Search size={15} color="#94A3B8" />
                  </InputAdornment>
                ),
              },
            }}
            size="small"
            sx={{ flex: 1, minWidth: 200 }}
          />
          <FormControl size="small" sx={{ minWidth: 180 }}>
            <InputLabel sx={{ fontSize: "0.8125rem" }}>Filter</InputLabel>
            <Select
              value={filter}
              label="Filter"
              onChange={(e) => setFilter(e.target.value as FilterMode)}
              sx={{ fontSize: "0.8125rem" }}
            >
              <MenuItem value="all">All Transactions</MenuItem>
              <MenuItem value="credits">Credits</MenuItem>
              <MenuItem value="debits">Debits</MenuItem>
            </Select>
          </FormControl>
        </Box>
      </Paper>

      {/* Transaction list */}
      <Paper>
        {loading ? (
          <Box sx={{ py: 0.5 }}><ListSkeleton count={8} /></Box>
        ) : filtered.length === 0 ? (
          <Box sx={{ textAlign: "center", py: 5 }}>
            <Typography variant="body2" color="text.secondary">No transactions found</Typography>
          </Box>
        ) : (
          <Box>
            {grouped.map((group, gIdx) => (
              <Box key={group.rawDate}>
                {/* Date group header */}
                {gIdx > 0 && <Divider />}
                <Box
                  sx={{
                    px: 2.5,
                    py: 1.25,
                    bgcolor: "#F8FFFE",
                    borderBottom: "1px solid rgba(0,0,0,0.06)",
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <Typography sx={{ fontSize: "0.78rem", fontWeight: 700, color: "#0F172A" }}>
                    {group.dateLabel}
                  </Typography>
                  <Chip
                    label={`${group.items.length} txn${group.items.length > 1 ? "s" : ""}`}
                    size="small"
                    sx={{
                      height: 18,
                      fontSize: "0.6rem",
                      bgcolor: "rgba(13,148,136,0.08)",
                      color: "#0F766E",
                      border: "1px solid rgba(13,148,136,0.15)",
                    }}
                  />
                </Box>

                {/* Transactions in this group */}
                {group.items.map((item, idx) => (
                  <Box key={(item as TransactionDTO).transactionId}>
                    {idx > 0 && <Divider sx={{ mx: 2 }} />}
                    <TransactionItem tx={item as TransactionDTO} onClick={() => setSelected(item)} />
                  </Box>
                ))}
              </Box>
            ))}
          </Box>
        )}
      </Paper>

      {/* Detail Dialog */}
      <Dialog
        open={!!selected}
        onClose={() => setSelected(null)}
        slotProps={{ paper: { sx: { borderRadius: "16px", minWidth: 340, maxWidth: 400 } } }}
      >
        <DialogTitle>Transaction Details</DialogTitle>
        <DialogContent>
          {selected && (() => {
            const tx = selected as TransactionDTO;
            const isCredit =
              tx.type === "LOAD_MONEY" ||
              tx.type === "CREDIT" ||
              (tx.type === "WALLET_TO_WALLET" && tx.receiverWalletId === walletId);
            let dateStr = "";
            try { dateStr = format(parseISO(tx.createdAt), "dd MMM yyyy, hh:mm a"); } catch { dateStr = tx.createdAt; }
            return (
              <Box>
                <Box
                  sx={{
                    textAlign: "center",
                    py: 2.5,
                    bgcolor: isCredit ? "rgba(5,150,105,0.05)" : "rgba(239,68,68,0.05)",
                    borderRadius: "12px",
                    mb: 2,
                    border: `1px solid ${isCredit ? "rgba(5,150,105,0.15)" : "rgba(239,68,68,0.12)"}`,
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 800,
                      fontSize: "2rem",
                      letterSpacing: "-0.02em",
                      color: isCredit ? "#059669" : "#EF4444",
                    }}
                  >
                    {isCredit ? "+" : "−"}{fmtAmount(tx.amount)}
                  </Typography>
                  <Chip
                    label={tx.status}
                    color={tx.status === "SUCCESS" ? "success" : tx.status === "PENDING" ? "warning" : "error"}
                    size="small"
                    sx={{ mt: 0.75 }}
                  />
                </Box>
                {[
                  ["Transaction Type", tx.type],
                  ["Description", tx.description || "—"],
                  ["Date & Time", dateStr],
                ].map(([label, value]) => (
                  <Box key={label} sx={{ display: "flex", justifyContent: "space-between", gap: 2, py: 0.875 }}>
                    <Typography variant="caption" color="text.secondary" sx={{ flexShrink: 0 }}>{label}</Typography>
                    <Typography variant="caption" sx={{ fontWeight: 600, textAlign: "right" }}>{value}</Typography>
                  </Box>
                ))}
                <Divider sx={{ my: 1 }} />
                <Box sx={{ py: 0.875 }}>
                  <Typography variant="caption" color="text.secondary" sx={{ display: "block", mb: 0.5 }}>
                    Transaction ID
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: "0.72rem",
                      fontFamily: "monospace",
                      fontWeight: 600,
                      color: "#0F172A",
                      wordBreak: "break-all",
                      bgcolor: "#F8FFFE",
                      border: "1px solid rgba(13,148,136,0.15)",
                      borderRadius: "8px",
                      px: 1.25,
                      py: 0.75,
                    }}
                  >
                    {tx.transactionId}
                  </Typography>
                </Box>
              </Box>
            );
          })()}
        </DialogContent>
        <DialogActions sx={{ pb: 2, px: 2.5 }}>
          <Button onClick={() => setSelected(null)} variant="contained" fullWidth size="small">
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default TransactionsPage;
