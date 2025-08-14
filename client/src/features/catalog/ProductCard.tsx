import { Button, Card, CardActions, CardContent, CardMedia, Typography } from "@mui/material";
import type { Product } from "../../app/models/Product";
import { Link } from "react-router-dom";
type Props={
    product:Product;

}
export default function ProductCard({product}:Props) {
  return (
    <Card elevation={3} sx={{width:280, borderRadius:2,justifyContent:'space-between',display:'flex',flexDirection:'column'}}>
        <CardMedia sx={{height:240, backgroundSize:'cover'}} image={product.pictureUrl} title={product.name}></CardMedia>
        <CardContent>
            <Typography gutterBottom variant="subtitle2" sx={{textTransform:"uppercase"}}>{product.name}</Typography>
            <Typography variant="h6" color="secondary">${(product.price/100).toFixed(2)}</Typography>
        </CardContent>
        <CardActions sx={{justifyContent:"space-between"}}>
            <Button size="small" >Add to cart</Button>
            <Button size="small" component={Link} to={`/catalog/${product.id}`}>View</Button>
        </CardActions>
    </Card>
  );
}