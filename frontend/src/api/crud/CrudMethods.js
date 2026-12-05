import { products } from "../../static/static"
export const getProductById= (id)=>{

    return products.find(product=>product.id===parseInt(id))

}