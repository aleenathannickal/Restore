import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import type { Product } from "../../app/models/Product";
import { Button, Divider, Grid2, Table, TableBody, TableCell, TableContainer, TableRow, TextField, Typography } from "@mui/material";

export default function ProductDetails() {
    const {id}=useParams();
    const [product,setproduct]=useState<Product | null>(null);
useEffect(() => {
    fetch(`https://localhost:5001/api/products/${id}`)
    .then(response=>response.json())
    .then(data=>setproduct(data))
    .catch(error=>console.log(error));
},[id]);

if (!product) return <Typography variant="h6"></Typography>;
const productDetails=[
    {name:'Name',value:product.name},
    {name:'Description',value:product.description},
    {name:'Type',value:product.type},
    {name:'Brand',value:product.brand},
    {name:'Quantity in stock',value:product.quantityInStock}
];
  return (
    <Grid2 container spacing={6} maxWidth='lg' sx={{mx:'auto'}}>
        <Grid2 size={6}>
            <img src={product.pictureUrl} alt={product.name} width='100%'></img>
        </Grid2>
        <Grid2 size={6}>
            <Typography variant="h3">{product.name}</Typography>        
            <Divider sx={{mb:2}}/>
             <Typography variant="h4" color="secondary">${(product.price/100).toFixed(2)}</Typography> 
             <TableContainer>
                <Table sx={{'& td':{fontSize:'1rem'}}}>
                    <TableBody>
                        {productDetails.map((detail,index)=>(
                            <TableRow key={index}>
                                <TableCell sx={{fontWeight:'bold'}}>{detail.name}:</TableCell>
                                <TableCell >{detail.value}</TableCell>
                            </TableRow>                          
                        ))}
                    </TableBody>
                </Table>
             </TableContainer>
             <Grid2 container spacing={2} marginTop={3}>
                <Grid2 size={6}>
                    <TextField type='number' variant="outlined" name='Quantity' defaultValue={1} fullWidth label="Quantity in basket"></TextField>
                </Grid2>
                <Grid2 size={6}>
                    <Button sx={{height:'55px'}} size="large" variant="contained" color="primary" fullWidth>Add to Basket</Button>
                </Grid2>
             </Grid2>
        </Grid2>
    </Grid2>
  )
}