import { Component, ErrorInfo, ReactNode } from "react";
import { Box, Typography, Button, Paper } from "@mui/material";
import { AlertTriangle, RefreshCw, Home, Wallet } from "lucide-react";

interface Props { children: ReactNode; }
interface State { hasError: boolean; error: Error | null; }

export default class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false, error: null };

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error("[ErrorBoundary]", error, info.componentStack);
  }

  handleRetry = () => {
    this.setState({ hasError: false, error: null });
  };

  render() {
    if (!this.state.hasError) return this.props.children;

    return (
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "#F4F6FB",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          p: 3,
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box sx={{ position: "absolute", top: -100, right: -80, width: 380, height: 380, borderRadius: "50%", background: "radial-gradient(circle, rgba(239,68,68,0.05) 0%, transparent 70%)", pointerEvents: "none" }} />
        <Box sx={{ position: "absolute", bottom: -80, left: -60, width: 300, height: 300, borderRadius: "50%", background: "radial-gradient(circle, rgba(13,148,136,0.04) 0%, transparent 70%)", pointerEvents: "none" }} />

        <Box sx={{ textAlign: "center", maxWidth: 500, position: "relative" }}>
          {/* Brand */}
          <Box sx={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 1.25, mb: 5 }}>
            <Box sx={{ width: 34, height: 34, borderRadius: "10px", background: "linear-gradient(135deg, #0D9488, #0F766E)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Wallet size={17} color="#fff" />
            </Box>
            <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1rem", color: "#0F172A" }}>
              DigiWallet
            </Typography>
          </Box>

          {/* Icon */}
          <Box sx={{ width: 80, height: 80, borderRadius: "24px", bgcolor: "rgba(239,68,68,0.08)", border: "1px solid rgba(239,68,68,0.15)", display: "flex", alignItems: "center", justifyContent: "center", mx: "auto", mb: 3 }}>
            <AlertTriangle size={36} color="#EF4444" />
          </Box>

          <Typography sx={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.375rem", color: "#0F172A", mb: 1 }}>
            Something went wrong
          </Typography>
          <Typography sx={{ fontSize: "0.9rem", color: "#64748B", lineHeight: 1.65, mb: 3.5 }}>
            An unexpected error occurred. You can retry or return to the dashboard.
          </Typography>

          {/* Error detail */}
          {this.state.error?.message && (
            <Paper
              sx={{ bgcolor: "#FEF2F2", border: "1px solid rgba(239,68,68,0.18)", borderRadius: "10px", px: 2.5, py: 1.5, mb: 3.5, textAlign: "left" }}
            >
              <Typography sx={{ fontSize: "0.72rem", fontWeight: 700, color: "#DC2626", textTransform: "uppercase", letterSpacing: "0.06em", mb: 0.5 }}>
                Error detail
              </Typography>
              <Typography sx={{ fontSize: "0.78rem", color: "#B91C1C", fontFamily: "monospace", wordBreak: "break-all" }}>
                {this.state.error.message}
              </Typography>
            </Paper>
          )}

          <Box sx={{ display: "flex", gap: 1.5, justifyContent: "center", flexWrap: "wrap" }}>
            <Button
              variant="contained"
              startIcon={<RefreshCw size={15} />}
              onClick={this.handleRetry}
              sx={{ px: 3, py: 1.125, fontWeight: 700, fontSize: "0.875rem" }}
            >
              Try Again
            </Button>
            <Button
              variant="outlined"
              startIcon={<Home size={15} />}
              onClick={() => { window.location.href = "/dashboard"; }}
              sx={{ px: 3, py: 1.125, fontWeight: 600, fontSize: "0.875rem", borderColor: "rgba(13,148,136,0.35)", color: "#0D9488", "&:hover": { borderColor: "#0D9488", bgcolor: "rgba(13,148,136,0.04)" } }}
            >
              Go Home
            </Button>
          </Box>
        </Box>
      </Box>
    );
  }
}
