import { DarkMode, LightMode, ShoppingCart } from "@mui/icons-material";
import { AppBar, Badge, Box, IconButton, List, ListItem, Toolbar, Typography } from "@mui/material";
import { yellow } from "@mui/material/colors";
import { NavLink } from "react-router-dom";
type props = {
    toggleDarkMode:()=> void;
    darkMode: boolean;
}
const midLinks=[
    {title:'Catalog',path:'/Catalog'},
    {title:'About',path:'/About'},
    {title:'Contact',path:'/contact'}
]
const rightLinks=[
    {title:'Login',path:'/login'},
    {title:'Register',path:'/register'}
]
const navStyles={
    color:"inherit", 
    typography:'h6',
    textDecoration:'none',
    '&:hover':{color:'grey.500'},
    '&.active':{color:'#baecf9'}
}
export default function Navbar({toggleDarkMode,darkMode}:props) {
  return (
    <AppBar position='fixed'>
        <Toolbar sx={{display:'flex',justifyContent:'space-between', alignItems:'center' }}>
            <Box sx={{display:'flex', alignItems:'center'}}>
            <Typography variant="h6" component={NavLink} to='/' sx={navStyles}>RE-STORE</Typography>
            <IconButton onClick={toggleDarkMode}>
                {darkMode? <DarkMode /> : <LightMode sx={{color:yellow}} />}
            </IconButton>
            </Box>
            <Box>
            <List sx={{display:'flex'}}>
                {midLinks.map(({title,path})=>(
                     <ListItem 
                        key={path} 
                        component={NavLink} 
                        to={path} 
                        sx={navStyles}>
                        {title.toUpperCase()}
                    </ListItem>
                ))}
            </List>
            </Box>
            <Box sx={{display:'flex', alignItems:'center'}}>
            <IconButton size="large" color="inherit">
                <Badge badgeContent={4} color="secondary">
                    <ShoppingCart/>
                </Badge>
            </IconButton>
             <List sx={{display:'flex'}}>
                {rightLinks.map(({title,path})=>(
                     <ListItem 
                        key={path} 
                        component={NavLink} 
                        to={path} 
                        sx={navStyles}>
                            {title.toUpperCase()}
                        </ListItem>
                ))}
            </List>
            </Box>
        </Toolbar>
    </AppBar> 
)
}