import { useEffect, useState } from "react";
import { Box, Typography, Button, Paper, Divider } from "@mui/material";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { getProvidersByCategory } from "../../api/bbps.api";
import { BBPSProvider } from "../../types";
import { ListSkeleton } from "../../components/common/SkeletonLoader";

function CategoryPage() {
  const { categoryCode } = useParams<{ categoryCode: string }>();
  const navigate = useNavigate();
  const [providers, setProviders] = useState<BBPSProvider[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!categoryCode) return;
    getProvidersByCategory(categoryCode)
      .then((r) => setProviders(r.data.data ?? r.data ?? []))
      .catch(() => toast.error("Failed to load providers"))
      .finally(() => setLoading(false));
  }, [categoryCode]);

  const label = categoryCode?.replace(/_/g, " ").toLowerCase() ?? "category";
  const title = label.charAt(0).toUpperCase() + label.slice(1);

  return (
    <Box>
      <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 2 }}>
        <Button startIcon={<ArrowLeft size={15} />} onClick={() => navigate("/bbps")} sx={{ color: "text.secondary", minWidth: 0, p: 0.5 }}>
          Back
        </Button>
        <Typography sx={{ fontWeight: 700, fontSize: "1.125rem", color: "text.primary" }}>{title} Providers</Typography>
      </Box>

      {loading ? (
        <Paper sx={{ py: 0.5 }}><ListSkeleton count={5} /></Paper>
      ) : providers.length === 0 ? (
        <Paper sx={{ textAlign: "center", py: 5 }}>
          <Typography variant="body2" color="text.secondary">No providers available</Typography>
        </Paper>
      ) : (
        <Paper>
          <Box sx={{ px: 2.5, py: 1.25, bgcolor: "#F5FFFE", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              {providers.length} Providers
            </Typography>
          </Box>
          {providers.map((p, idx) => (
            <Box key={p.providerId}>
              {idx > 0 && <Divider />}
              <Box
                onClick={() => navigate(`/bbps/pay/${p.providerId}`)}
                sx={{
                  display: "flex", alignItems: "center", gap: 2, px: 2.5, py: 1.75,
                  cursor: "pointer", "&:hover": { bgcolor: "#F0FDFA" }, transition: "background 0.12s",
                }}
              >
                <Box sx={{ width: 40, height: 40, borderRadius: "11px", bgcolor: "rgba(13,148,136,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: "1px solid rgba(13,148,136,0.14)" }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "1rem", color: "primary.main" }}>
                    {p.providerName?.[0]?.toUpperCase() ?? "P"}
                  </Typography>
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }}>{p.providerName}</Typography>
                  <Typography variant="caption" color="text.secondary">{p.providerId}</Typography>
                </Box>
                <ChevronRight size={15} color="#94A3B8" />
              </Box>
            </Box>
          ))}
        </Paper>
      )}
    </Box>
  );
}

export default CategoryPage;
