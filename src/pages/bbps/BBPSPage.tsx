import { Box, Typography, Grid, Paper, Divider } from "@mui/material";
import { Zap, Droplets, Flame, Tv, Signal, Smartphone, Shield, Tag, ChevronRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const CATEGORIES = [
  { code: "ELECTRICITY", label: "Electricity", icon: Zap, color: "#F59E0B", desc: "Board & utilities" },
  { code: "WATER", label: "Water", icon: Droplets, color: "#3B82F6", desc: "Municipal & tanker" },
  { code: "GAS", label: "Gas", icon: Flame, color: "#F97316", desc: "PNG & cylinders" },
  { code: "DTH", label: "DTH", icon: Tv, color: "#8B5CF6", desc: "Dish & cable TV" },
  { code: "BROADBAND", label: "Broadband", icon: Signal, color: "#06B6D4", desc: "Fiber & internet" },
  { code: "MOBILE_POSTPAID", label: "Mobile Postpaid", icon: Smartphone, color: "#10B981", desc: "Airtel, Jio, Vi" },
  { code: "INSURANCE", label: "Insurance", icon: Shield, color: "#6366F1", desc: "LIC & health" },
  { code: "FASTAG", label: "FASTag", icon: Tag, color: "#F43F5E", desc: "NHAI & toll" },
];

function BBPSPage() {
  const navigate = useNavigate();

  return (
    <Box>
      <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#0F172A", mb: 0.25 }}>Pay Bills</Typography>
      <Typography sx={{ fontSize: "0.8125rem", color: "#94A3B8", mb: 2 }}>Select a category to pay your bill</Typography>

      <Paper>
        <Grid container>
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Grid size={{ xs: 12, sm: 6 }} key={cat.code}>
                <Box
                  onClick={() => navigate(`/bbps/${cat.code}`)}
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 2,
                    px: 2.5,
                    py: 1.75,
                    cursor: "pointer",
                    borderRight: { sm: idx % 2 === 0 ? "1px solid rgba(0,0,0,0.07)" : "none" },
                    borderBottom: idx < CATEGORIES.length - 2 ? "1px solid rgba(0,0,0,0.07)" : "none",
                    "&:hover": { bgcolor: "#F0FDFA" },
                    transition: "background 0.12s",
                  }}
                >
                  <Box sx={{ width: 40, height: 40, borderRadius: "11px", bgcolor: `${cat.color}12`, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${cat.color}22`, flexShrink: 0 }}>
                    <Icon size={18} color={cat.color} />
                  </Box>
                  <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                    <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }}>{cat.label}</Typography>
                    <Typography variant="caption" color="text.secondary">{cat.desc}</Typography>
                  </Box>
                  <ChevronRight size={15} color="#94A3B8" />
                </Box>
                {idx < CATEGORIES.length - 1 && <Divider sx={{ display: { xs: "block", sm: "none" } }} />}
              </Grid>
            );
          })}
        </Grid>
      </Paper>
    </Box>
  );
}

export default BBPSPage;
