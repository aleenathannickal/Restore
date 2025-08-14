import { useState } from "react";
import Container from "@mui/material/Container/Container";
import Navbar from "./Navbar";
import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";
import { Outlet } from "react-router-dom";

function App() {
 
  const[darkMode,setdarkMode]=useState(false);
  const paletteType= darkMode ? 'dark' : 'light';
  const theme = createTheme({
    palette:{
      mode:darkMode ? 'dark' : 'light',
      background: {
        default:(paletteType==='light')? '#eaeaea' : '#121212',
      }


    }
  });
  const toggleDarkMode = () => {setdarkMode(!darkMode);}

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
    <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode}></Navbar>
    <Box sx={{ backgroundColor: (darkMode? '#121212' : '#eaeaea'), minHeight: '100vh' }}>
    <Container maxWidth="xl" sx={{mt:14}}>
     <Outlet/>
    </Container >
    </Box>
    </ThemeProvider>
  );
}

export default App
