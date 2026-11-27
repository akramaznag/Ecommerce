import pBag from "../assets/pBag.jpg";
import pBelt from "../assets/pBelt.jpg";
import pCard from "../assets/pCard.jpg";
import pWallet from "../assets/pWallet.jpg";
import atelier from "../assets/atelier.jpg";
import pBlack from "../assets/pBlack.jpg";

export const links =['shopAll','Wallets','Belts','Bags','atelier'];

export const options = ['All','Wallets','Belts','Bags','Small Leather Goods'];

export const pricesRange = ['≤ 500 MAD','≤ 1.000 MAD','≤ 2.000 MAD','≤ 3.500 MAD'];

export const sortOptions = [
  { value: "featured", label: "SORT: FEATURED" },
  { value: "price-low-to-high", label: "PRICE: LOW TO HIGH" },
  { value: "price-high-to-low", label: "PRICE: HIGH TO LOW" },
  { value: "on-sale-first", label: "ON SALE FIRST" },
];
 

export const secondSection = [
    {
        title:"24–72h",
        desc:"Delivery across Morocco"
    },
    {
        title:"Cash",
        desc:"On delivery, everywhere",
    },
    {
        title:"14 days",
        desc:"Free returns",
    },
    {
        title:"Lifetime",
        desc:"Repairs at the atelier",
    }

]

export const products = [
  {
    id: 1,
    name: "Riad Weekender",
    category: "Bags",
    price: 2890,
    originalPrice: 3400,
    discount: "-15%",
    images: [pBag, atelier],
    colors: ["tan","cream"],
    badges: [
        {val:"Sale",bgColor:"cream",textColor:"white"}, 
        {val:"New",bgColor:"white",textColor:"black"}
    ],
    stock: 3,
    storage: {val:"Only 3 left",color:"cream"},
  },
  {
    id: 2,
    name: "Medina Card Holder",
    category: "Small Leather Goods",
    price: 290,
    originalPrice: null,
    discount: null,
    images: [pCard,pWallet],
    colors: ["black", "cream"],
    badges: [
        {val:"New",bgColor:"white",textColor:"black"}
    ],    
    stock: null,
    storage: {val:"In Stock",color:"success"},


  },
  {
    id: 3,
    name: "Noir Essentials Set",
    category: "Small Leather Goods",
    price: 890,
    originalPrice: 1100,
    discount: "-19%",
    images: [pBlack,pBelt],
    colors: ["darkGreen"],
    badges: [
        {val:"Sale",bgColor:"cream",textColor:"white"}, 
        {val:"New",bgColor:"white",textColor:"black"}
    ],
    storage: {val:"Only 3 left",color:"cream"},



  },
  {
    id: 4,
    name: "Oasis Duffel",
    category: "Bags",
    price: 2490,
    originalPrice: null,
    discount: null,
    images: [pBag,atelier],
    colors: ["tan", "saffron"],
    badges: [
        {val:"New",bgColor:"white",textColor:"black"}
    ], 
    storage: {val:"In Stock",color:"success"},


  },
];

