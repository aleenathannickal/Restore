import { useState,useEffect } from "react";
import type { Product } from "../models/Product";
import Catalog from "../../features/catalog/Catalog";
import Container from "@mui/material/Container/Container";
import Navbar from "./Navbar";
import { Box, createTheme, CssBaseline, ThemeProvider } from "@mui/material";

function App() {
  const[products,setProducts]=useState<Product[]>([]);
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

    useEffect(() => {fetch('https://localhost:5001/api/products')
    .then(response => response.json())
    .then(data=>setProducts(data))},[]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
    <Navbar toggleDarkMode={toggleDarkMode} darkMode={darkMode}></Navbar>
    <Box sx={{ backgroundColor: (darkMode? '#121212' : '#eaeaea'), minHeight: '100vh' }}>
    <Container maxWidth="xl" sx={{mt:14}}>
      <Catalog products={products}></Catalog>
    </Container >
    </Box>
    </ThemeProvider>
  );
}

export default App
