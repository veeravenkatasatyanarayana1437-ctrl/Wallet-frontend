import { Skeleton, Box } from "@mui/material";

export function WalletCardSkeleton() {
  return (
    <Skeleton
      variant="rectangular"
      height={210}
      sx={{ borderRadius: "20px", background: "linear-gradient(135deg, rgba(13,148,136,0.15), rgba(124,58,237,0.1))" }}
      animation="wave"
    />
  );
}

export function TransactionSkeleton() {
  return (
    <Box sx={{ display: "flex", gap: 1.75, px: 2, py: 1.5, alignItems: "center" }}>
      <Skeleton variant="rounded" width={40} height={40} sx={{ borderRadius: "12px", flexShrink: 0 }} animation="wave" />
      <Box sx={{ flexGrow: 1 }}>
        <Skeleton variant="text" width="55%" height={14} sx={{ mb: 0.5 }} animation="wave" />
        <Skeleton variant="text" width="38%" height={11} animation="wave" />
      </Box>
      <Box sx={{ textAlign: "right" }}>
        <Skeleton variant="text" width={72} height={14} animation="wave" />
      </Box>
    </Box>
  );
}

export function ListSkeleton({ count = 5 }: { count?: number }) {
  return <>{Array.from({ length: count }).map((_, i) => <TransactionSkeleton key={i} />)}</>;
}

export function StatCardSkeleton() {
  return (
    <Box sx={{ p: 2, borderRadius: "12px", bgcolor: "#FFFFFF", border: "1px solid rgba(0,0,0,0.05)" }}>
      <Skeleton variant="rounded" width={36} height={36} sx={{ borderRadius: "10px", mb: 1.5 }} animation="wave" />
      <Skeleton variant="text" width="50%" height={12} sx={{ mb: 0.5 }} animation="wave" />
      <Skeleton variant="text" width="70%" height={22} animation="wave" />
    </Box>
  );
}
