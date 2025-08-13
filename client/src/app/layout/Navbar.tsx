import { DarkMode, LightMode } from "@mui/icons-material";
import { AppBar, IconButton, Toolbar, Typography } from "@mui/material";
import { yellow } from "@mui/material/colors";
type props = {
    toggleDarkMode:()=> void;
    darkMode: boolean;
}
export default function Navbar({toggleDarkMode,darkMode}:props) {
  return (
    <AppBar position='fixed'>
        <Toolbar >
            <Typography variant="h6">RESTORE</Typography>
            <IconButton onClick={toggleDarkMode}>
                {darkMode? <DarkMode /> : <LightMode sx={{color:yellow}} />}
            </IconButton>
        </Toolbar>
    </AppBar> 
)
}