import { createTheme } from "@mui/material/styles";

const PRIMARY = "#0D9488";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: PRIMARY, light: "#2DD4BF", dark: "#0F766E", contrastText: "#fff" },
    secondary: { main: "#06B6D4" },
    success: { main: "#10B981", light: "#D1FAE5", dark: "#059669" },
    error: { main: "#EF4444", light: "#FEE2E2", dark: "#DC2626" },
    warning: { main: "#F59E0B", light: "#FEF3C7", dark: "#D97706" },
    info: { main: "#3B82F6", light: "#DBEAFE" },
    background: { default: "#F4F6FB", paper: "#FFFFFF" },
    divider: "rgba(0,0,0,0.06)",
    text: { primary: "#0F172A", secondary: "#64748B" },
  },
  typography: {
    fontFamily: "'Poppins', 'Inter', system-ui, sans-serif",
    h1: { fontFamily: "'Poppins', sans-serif", fontWeight: 800, letterSpacing: "-0.025em" },
    h2: { fontFamily: "'Poppins', sans-serif", fontWeight: 700, letterSpacing: "-0.02em" },
    h3: { fontFamily: "'Poppins', sans-serif", fontWeight: 700, letterSpacing: "-0.018em" },
    h4: { fontFamily: "'Poppins', sans-serif", fontWeight: 700, letterSpacing: "-0.015em" },
    h5: { fontFamily: "'Poppins', sans-serif", fontWeight: 700, letterSpacing: "-0.01em" },
    h6: { fontFamily: "'Poppins', sans-serif", fontWeight: 600, letterSpacing: "-0.008em" },
    subtitle1: { fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.9375rem" },
    subtitle2: { fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: "0.8125rem" },
    body1: { fontFamily: "'Inter', sans-serif", fontSize: "0.9375rem" },
    body2: { fontFamily: "'Inter', sans-serif", fontSize: "0.8125rem" },
    caption: { fontFamily: "'Inter', sans-serif", fontSize: "0.72rem" },
    overline: { fontFamily: "'Inter', sans-serif", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em" },
    button: { fontFamily: "'Poppins', sans-serif", fontWeight: 600, textTransform: "none", letterSpacing: 0 },
  },
  shape: { borderRadius: 12 },
  shadows: [
    "none",
    "0 1px 3px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)",
    "0 2px 8px rgba(0,0,0,0.07), 0 1px 3px rgba(0,0,0,0.04)",
    "0 4px 16px rgba(0,0,0,0.08), 0 2px 6px rgba(0,0,0,0.04)",
    "0 8px 24px rgba(0,0,0,0.09), 0 4px 8px rgba(0,0,0,0.04)",
    "0 12px 32px rgba(0,0,0,0.1), 0 4px 12px rgba(0,0,0,0.05)",
    "0 16px 40px rgba(0,0,0,0.1)",
    "0 20px 48px rgba(0,0,0,0.1)",
    "0 24px 56px rgba(0,0,0,0.1)",
    "0 28px 60px rgba(0,0,0,0.1)",
    "0 32px 64px rgba(0,0,0,0.1)",
    "0 36px 68px rgba(0,0,0,0.1)",
    "0 40px 72px rgba(0,0,0,0.1)",
    "0 44px 76px rgba(0,0,0,0.1)",
    "0 48px 80px rgba(0,0,0,0.1)",
    "0 52px 84px rgba(0,0,0,0.1)",
    "0 56px 88px rgba(0,0,0,0.1)",
    "0 60px 92px rgba(0,0,0,0.1)",
    "0 64px 96px rgba(0,0,0,0.1)",
    "0 68px 100px rgba(0,0,0,0.1)",
    "0 72px 104px rgba(0,0,0,0.1)",
    "0 76px 108px rgba(0,0,0,0.1)",
    "0 80px 112px rgba(0,0,0,0.1)",
    "0 84px 116px rgba(0,0,0,0.1)",
    "0 88px 120px rgba(0,0,0,0.1)",
  ] as any,
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          background: "#F4F6FB",
          color: "#0F172A",
          fontFamily: "'Inter', system-ui, sans-serif",
        },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true, disableRipple: false },
      styleOverrides: {
        root: {
          borderRadius: 10,
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 600,
          textTransform: "none",
          fontSize: "0.8125rem",
          transition: "all 0.2s ease",
          "&.MuiButton-containedPrimary": {
            background: `linear-gradient(135deg, #0F766E 0%, #0D9488 100%)`,
            boxShadow: `0 4px 16px rgba(13,148,136,0.3)`,
            "&:hover": {
              background: `linear-gradient(135deg, #0C6B63 0%, #0A8A7F 100%)`,
              boxShadow: `0 6px 20px rgba(13,148,136,0.4)`,
              transform: "translateY(-1px)",
            },
          },
        },
        sizeSmall: { padding: "5px 14px", fontSize: "0.75rem" },
        sizeLarge: { padding: "12px 28px", fontSize: "0.9375rem" },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 10,
            background: "#FAFBFF",
            fontFamily: "'Inter', sans-serif",
            fontSize: "0.875rem",
            transition: "all 0.2s",
            "& fieldset": { borderColor: "rgba(0,0,0,0.1)", borderWidth: 1.5 },
            "&:hover fieldset": { borderColor: "rgba(13,148,136,0.4)" },
            "&.Mui-focused fieldset": { borderColor: PRIMARY, borderWidth: 2 },
          },
          "& .MuiInputLabel-root": { fontFamily: "'Inter', sans-serif", fontSize: "0.8125rem" },
          "& .MuiInputLabel-root.Mui-focused": { color: PRIMARY },
        },
      },
    },
    MuiPaper: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundImage: "none",
          borderRadius: 16,
          border: "1px solid rgba(0,0,0,0.05)",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.03)",
        },
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: {
          backgroundImage: "none",
          borderRadius: 16,
          border: "1px solid rgba(0,0,0,0.05)",
          boxShadow: "0 1px 4px rgba(0,0,0,0.06), 0 0 0 1px rgba(0,0,0,0.03)",
          transition: "all 0.25s ease",
          "&:hover": { boxShadow: "0 8px 24px rgba(0,0,0,0.1), 0 2px 8px rgba(0,0,0,0.04)" },
        },
      },
    },
    MuiDivider: {
      styleOverrides: { root: { borderColor: "rgba(0,0,0,0.06)" } },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 8,
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          fontSize: "0.7rem",
        },
        sizeSmall: { height: 22, fontSize: "0.67rem", padding: "0 2px" },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          fontFamily: "'Inter', sans-serif",
          fontWeight: 600,
          textTransform: "none",
          fontSize: "0.8125rem",
          minHeight: 44,
          padding: "8px 20px",
        },
      },
    },
    MuiTabs: {
      styleOverrides: {
        root: { minHeight: 44 },
        indicator: { height: 3, borderRadius: "3px 3px 0 0", background: `linear-gradient(90deg, #0F766E, #0D9488)` },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          backgroundImage: "none",
          backgroundColor: "#FFFFFF",
          color: "#0F172A",
          boxShadow: "0 1px 0 rgba(0,0,0,0.07)",
        },
      },
    },
    MuiDialogTitle: {
      styleOverrides: {
        root: { fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: "1.0625rem" },
      },
    },
    MuiTooltip: {
      styleOverrides: {
        tooltip: {
          fontFamily: "'Inter', sans-serif",
          fontSize: "0.72rem",
          borderRadius: 8,
          background: "#0F172A",
        },
      },
    },
  },
});

export default theme;
