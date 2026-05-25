import { Box, Typography, Chip } from "@mui/material";
import { ArrowDownLeft, ArrowUpRight, Zap, RefreshCw } from "lucide-react";
import { format, parseISO } from "date-fns";
import { TransactionDTO } from "../../types";
import useAppStore from "../../store/useAppStore";

interface Props { tx: TransactionDTO; onClick?: () => void; }

const fmt = (n: number) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 2 }).format(n);

const TYPE_META: Record<string, { label: string; icon: React.ElementType; color: string; bg: string }> = {
  LOAD_MONEY:       { label: "Wallet Top-Up",    icon: ArrowDownLeft, color: "#0F766E", bg: "rgba(13,148,136,0.1)" },
  CREDIT:           { label: "Credit",            icon: ArrowDownLeft, color: "#0F766E", bg: "rgba(13,148,136,0.1)" },
  WALLET_TO_WALLET: { label: "Wallet Transfer",  icon: RefreshCw,     color: "#0891B2", bg: "rgba(8,145,178,0.1)" },
  WALLET_RECEIVED:  { label: "Money Received",   icon: ArrowDownLeft, color: "#0F766E", bg: "rgba(13,148,136,0.1)" },
  BANK_TRANSFER:    { label: "Bank Transfer",    icon: ArrowUpRight,  color: "#EF4444", bg: "rgba(239,68,68,0.1)" },
  BBPS:             { label: "Bill Payment",     icon: Zap,           color: "#F59E0B", bg: "rgba(245,158,11,0.1)" },
};

const DEFAULT_META = { label: "Transaction", icon: ArrowUpRight, color: "#EF4444", bg: "rgba(239,68,68,0.1)" };

const STATUS_COLOR: Record<string, "success" | "warning" | "error" | "default"> = {
  SUCCESS: "success", PENDING: "warning", FAILED: "error",
};

function truncateTxnId(id: string): string {
  if (!id) return "—";
  if (id.length <= 14) return id;
  return `${id.slice(0, 8)}...${id.slice(-6)}`;
}

export default function TransactionItem({ tx, onClick }: Props) {
  const walletId = useAppStore((s) => s.walletId);

  const isWalletReceived =
    tx.type === "WALLET_TO_WALLET" &&
    tx.receiverWalletId != null &&
    tx.receiverWalletId === walletId;

  const isCredit =
    tx.type === "LOAD_MONEY" ||
    tx.type === "CREDIT" ||
    isWalletReceived;

  const metaKey = isWalletReceived ? "WALLET_RECEIVED" : tx.type;
  const meta = TYPE_META[metaKey] ?? (isCredit ? TYPE_META.CREDIT : DEFAULT_META);
  const Icon = meta.icon;

  let dateStr = "";
  try { dateStr = format(parseISO(tx.createdAt), "dd MMM yyyy, hh:mm a"); }
  catch { dateStr = tx.createdAt ?? ""; }

  return (
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.75,
        px: 2,
        py: 1.5,
        cursor: onClick ? "pointer" : "default",
        borderRadius: "12px",
        "&:hover": onClick ? { bgcolor: "#F0FDFA" } : {},
        transition: "background 0.15s",
      }}
    >
      {/* Icon */}
      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: "12px",
          bgcolor: meta.bg,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          border: `1px solid ${meta.color}22`,
        }}
      >
        <Icon size={18} color={meta.color} />
      </Box>

      {/* Middle content */}
      <Box sx={{ flexGrow: 1, minWidth: 0 }}>
        {/* Title */}
        <Typography sx={{ fontWeight: 700, fontSize: "0.875rem", color: "#0F172A", lineHeight: 1.3 }} noWrap>
          {tx.description || meta.label}
        </Typography>

        {/* TXN ID + Status chip */}
        <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mt: 0.2 }}>
          <Typography
            sx={{
              fontSize: "0.72rem",
              color: "#94A3B8",
              fontFamily: "monospace",
              lineHeight: 1.2,
            }}
          >
            {truncateTxnId(tx.transactionId)}
          </Typography>
          {tx.status && (
            <Chip
              label={tx.status}
              size="small"
              color={STATUS_COLOR[tx.status] ?? "default"}
              sx={{ height: 18, fontSize: "0.6rem" }}
            />
          )}
        </Box>

        {/* Date + Type */}
        <Typography sx={{ fontSize: "0.7rem", color: "#94A3B8", lineHeight: 1.3, mt: 0.15 }} noWrap>
          {dateStr}
          {dateStr && " · "}
          <span style={{ color: "#64748B" }}>Transaction Type: {meta.label}</span>
        </Typography>
      </Box>

      {/* Amount */}
      <Box sx={{ textAlign: "right", flexShrink: 0 }}>
        <Typography
          sx={{
            fontWeight: 800,
            fontSize: "0.9375rem",
            color: isCredit ? "#059669" : "#EF4444",
            lineHeight: 1.2,
          }}
        >
          {isCredit ? "+" : "−"}{fmt(tx.amount)}
        </Typography>
      </Box>
    </Box>
  );
}
