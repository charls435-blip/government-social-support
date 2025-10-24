import { Box } from "@mui/material";
import TopNavigation from "@/components/TopNavigation";
import { Routing } from "@/pages";

function App() {
  return (
    <Box
      sx={{
        height: "100dvh",
        width: "100dvw",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <TopNavigation />
      <Box
        component="main"
        flex={1}
        sx={{
          px: "16px",
          py: "20px",
          overflow: "auto",
        }}
        mx={{
          px: "20px",
          py: "24px",
        }}
      >
        <Routing />
      </Box>
    </Box>
  );
}

export default App;
