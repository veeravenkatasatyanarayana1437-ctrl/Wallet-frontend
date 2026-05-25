import { useEffect, useState } from "react";
import { Box, Typography, Button, Paper, Dialog, DialogTitle, DialogContent, DialogActions, TextField, IconButton, CircularProgress, Grid, Chip, Divider, InputAdornment } from "@mui/material";
import { UserPlus, Trash2, Search, Building2 } from "lucide-react";
import toast from "react-hot-toast";
import { getBeneficiariesByUser, addBeneficiary, deleteBeneficiary } from "../api/beneficiary.api";
import useAppStore from "../store/useAppStore";
import { BeneficiaryDTO, AddBeneficiaryRequest } from "../types";
import { ListSkeleton } from "../components/common/SkeletonLoader";

const emptyForm: Omit<AddBeneficiaryRequest, "userId"> = {
  name: "", nickName: "", accountName: "", bankAccountNumber: "", bankName: "", ifscCode: "",
};

function BeneficiariesPage() {
  const userId = useAppStore((s) => s.userId);
  const [list, setList] = useState<BeneficiaryDTO[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState(emptyForm);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);
  const [search, setSearch] = useState("");

  const load = () => {
    if (!userId) return;
    setLoading(true);
    getBeneficiariesByUser(userId)
      .then((r) => setList(r.data.data ?? r.data ?? []))
      .catch(() => toast.error("Failed to load beneficiaries"))
      .finally(() => setLoading(false));
  };

  useEffect(load, [userId]);

  const handleAdd = async () => {
    if (!userId) return;
    if (!form.name || !form.accountName || !form.bankAccountNumber || !form.bankName || !form.ifscCode) {
      toast.error("Fill all required fields"); return;
    }
    setSaving(true);
    try {
      await addBeneficiary({ ...form, userId });
      toast.success("Beneficiary added!");
      setShowAdd(false);
      setForm(emptyForm);
      load();
    } catch (err: unknown) {
      toast.error((err as { response?: { data?: { message?: string } } })?.response?.data?.message ?? "Failed to add");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    setDeleting(id);
    try {
      await deleteBeneficiary(id);
      toast.success("Removed");
      setList((prev) => prev.filter((b) => b.beneficiaryId !== id));
    } catch { toast.error("Failed to delete"); }
    finally { setDeleting(null); }
  };

  const field = (key: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((p) => ({ ...p, [key]: e.target.value }));

  const filtered = search
    ? list.filter((b) => b.name.toLowerCase().includes(search.toLowerCase()) || b.bankName.toLowerCase().includes(search.toLowerCase()))
    : list;

  return (
    <Box>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.125rem", color: "#0F172A" }}>Beneficiaries</Typography>
        <Button variant="contained" size="small" startIcon={<UserPlus size={14} />} onClick={() => setShowAdd(true)}>
          Add New
        </Button>
      </Box>

      <Paper sx={{ mb: 2, px: 2.5, py: 1.5 }}>
        <TextField
          placeholder="Search by name or bank…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          sx={{ width: { xs: "100%", sm: 320 } }}
          slotProps={{ input: { startAdornment: <InputAdornment position="start"><Search size={15} color="#94A3B8" /></InputAdornment> } }}
        />
      </Paper>

      {loading ? (
        <Paper sx={{ py: 0.5 }}><ListSkeleton count={4} /></Paper>
      ) : filtered.length === 0 ? (
        <Paper sx={{ textAlign: "center", py: 5 }}>
          <Typography variant="body2" color="text.secondary">{search ? "No matching beneficiaries" : "No saved beneficiaries"}</Typography>
          {!search && <Button variant="outlined" size="small" sx={{ mt: 1.5 }} onClick={() => setShowAdd(true)}>Add First Beneficiary</Button>}
        </Paper>
      ) : (
        <Paper>
          <Box sx={{ px: 2.5, py: 1.25, bgcolor: "#F5FFFE", borderBottom: "1px solid rgba(0,0,0,0.07)" }}>
            <Typography variant="caption" color="text.secondary" sx={{ fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.06em" }}>
              {filtered.length} {filtered.length === 1 ? "Beneficiary" : "Beneficiaries"}
            </Typography>
          </Box>
          {filtered.map((b, idx) => (
            <Box key={b.beneficiaryId}>
              {idx > 0 && <Divider />}
              <Box sx={{ display: "flex", alignItems: "center", gap: 2, px: 2.5, py: 1.75 }}>
                <Box sx={{ width: 40, height: 40, borderRadius: "11px", bgcolor: "rgba(13,148,136,0.08)", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, border: "1px solid rgba(13,148,136,0.14)" }}>
                  <Typography sx={{ fontWeight: 700, fontSize: "0.9375rem", color: "primary.main" }}>
                    {b.name[0]?.toUpperCase()}
                  </Typography>
                </Box>
                <Box sx={{ flexGrow: 1, minWidth: 0 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.75, mb: 0.25 }}>
                    <Typography sx={{ fontWeight: 600, fontSize: "0.875rem" }}>{b.name}</Typography>
                    {b.nickName && <Chip label={b.nickName} size="small" sx={{ height: 17, fontSize: "0.6rem" }} />}
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5 }}>
                    <Building2 size={11} color="#94A3B8" />
                    <Typography variant="caption" color="text.secondary" noWrap>
                      {b.bankName} · {b.bankAccountNumber.slice(0, 4)}••••{b.bankAccountNumber.slice(-4)} · {b.ifscCode}
                    </Typography>
                  </Box>
                </Box>
                <IconButton
                  size="small"
                  onClick={() => handleDelete(b.beneficiaryId)}
                  disabled={deleting === b.beneficiaryId}
                  sx={{ color: "error.main", opacity: 0.6, "&:hover": { opacity: 1, bgcolor: "rgba(244,63,94,0.07)" }, borderRadius: "7px" }}
                >
                  {deleting === b.beneficiaryId ? <CircularProgress size={14} color="error" /> : <Trash2 size={15} />}
                </IconButton>
              </Box>
            </Box>
          ))}
        </Paper>
      )}

      <Dialog open={showAdd} onClose={() => !saving && setShowAdd(false)} slotProps={{ paper: { sx: { borderRadius: "12px", minWidth: 380, maxWidth: 480 } } }}>
        <DialogTitle>Add Beneficiary</DialogTitle>
        <DialogContent>
          <Grid container spacing={1.5} sx={{ mt: 0.25 }}>
            <Grid size={6}><TextField label="Name *" value={form.name} onChange={field("name")} fullWidth size="small" /></Grid>
            <Grid size={6}><TextField label="Nickname" value={form.nickName} onChange={field("nickName")} fullWidth size="small" /></Grid>
            <Grid size={12}><TextField label="Account Holder Name *" value={form.accountName} onChange={field("accountName")} fullWidth size="small" /></Grid>
            <Grid size={12}><TextField label="Bank Account Number *" value={form.bankAccountNumber} onChange={field("bankAccountNumber")} fullWidth size="small" /></Grid>
            <Grid size={6}><TextField label="Bank Name *" value={form.bankName} onChange={field("bankName")} fullWidth size="small" /></Grid>
            <Grid size={6}><TextField label="IFSC Code *" value={form.ifscCode} onChange={field("ifscCode")} fullWidth size="small" /></Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ pb: 2, px: 2.5, gap: 1 }}>
          <Button onClick={() => setShowAdd(false)} variant="outlined" size="small" disabled={saving}>Cancel</Button>
          <Button onClick={handleAdd} variant="contained" size="small" disabled={saving}>
            {saving ? <CircularProgress size={16} color="inherit" /> : "Add Beneficiary"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default BeneficiariesPage;
