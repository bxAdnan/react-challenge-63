import { useState } from "react";
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  Paper,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Switch,
  FormControlLabel,
  Box,
} from "@mui/material";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#ff4d8d",
    },
    background: {
      default: "#111111",
      paper: "#ffffff",
    },
    text: {
      primary: "#111111",
      secondary: "#555555",
    },
  },
  shape: {
    borderRadius: 12,
  },
});

export default function App() {
  const [compact, setCompact] = useState(false);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box
        sx={{
          minHeight: "100vh",
          bgcolor: "#111111",
          display: "flex",
          alignItems: "center",
          py: 4,
        }}
      >
        <Container maxWidth="sm">
          <Paper
            elevation={6}
            sx={{
              p: 3,
              bgcolor: "#ffffff",
              color: "#111111",
              border: "3px solid #ff4d8d",
              borderRadius: 4,
            }}
          >
            <Typography variant="h5" fontWeight={800} gutterBottom>
              Challenge 63: Material UI
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Accordion قابل للفتح والإغلاق مع Switch لتغيير عرض الحاوية.
            </Typography>

            <Accordion
              disableGutters
              sx={{
                bgcolor: "#fff0f6",
                color: "#111111",
                border: "1.5px solid #ff4d8d",
                borderRadius: "12px !important",
                mb: 2,
                "&:before": { display: "none" },
              }}
            >
              <AccordionSummary expandIcon={<Typography fontWeight={800}>+</Typography>}>
                <Typography fontWeight={700}>تفاصيل التحدي (Accordion)</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2">
                  هذا المحتوى يفتح ويغلق باستخدام مكونات Material UI مع هوية
                  الأسود والأبيض والوردي.
                </Typography>
              </AccordionDetails>
            </Accordion>

            <Box
              sx={{
                p: 2,
                borderRadius: 3,
                bgcolor: "#111111",
                color: "#ffffff",
                border: "1.5px solid #ff4d8d",
                maxWidth: compact ? "260px" : "100%",
                mx: "auto",
                transition: "max-width 0.25s ease",
              }}
            >
              <FormControlLabel
                control={
                  <Switch
                    checked={compact}
                    onChange={(e) => setCompact(e.target.checked)}
                    color="primary"
                  />
                }
                label={compact ? "Compact Mode: ON" : "Compact Mode: OFF"}
              />
              <Typography variant="body2" sx={{ mt: 1, color: "#ffd1e2" }}>
                جرّب تبديل المفتاح لملاحظة انكماش الصندوق وتوسعه.
              </Typography>
            </Box>
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  );
}
