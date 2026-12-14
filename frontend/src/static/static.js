import pBag from "../assets/pBag.jpg";
import pBelt from "../assets/pBelt.jpg";
import pCard from "../assets/pCard.jpg";
import pWallet from "../assets/pWallet.jpg";
import atelier from "../assets/atelier.jpg";
import pBlack from "../assets/pBlack.jpg";
import { LayoutGrid ,ShoppingBag,Package,MoveDiagonalIcon, Users, Warehouse, ChartColumn,MessageCircle, Clock, CheckCircle, Boxes, HandCoins} from "lucide-react";

export const links =['shopAll','Wallets','Belts','Bags','atelier'];

export const categories = ['All','Wallets','Belts','Bags','Small Leather Goods'];

export const pricesRange = ['≤ 500 MAD','≤ 1.000 MAD','≤ 2.000 MAD','≤ 3.500 MAD'];

export const adminDashboardOptions =['orders','products','customers'];

export const adminMenuOptions =[
  {
    option:'overview',
    icon:LayoutGrid
  },
  {
    option:'orders',
    icon:ShoppingBag
  },
  {
    option:'products',
    icon:Package
  },
  {
    option:'categories',
    icon:MoveDiagonalIcon,
  },
  {
    option:'customers',
    icon:Users
  },
  {
    option:'inventory',
    icon:Warehouse
  },
  {
    option:'analytics',
    icon:ChartColumn
  },
   {
    option:'whatssap',
    icon:MessageCircle
  }
]

export const adminGeneralStatictics=[
  {
    title:'Total orders',
    icon:Package,
    value:5
  },
  {
    title:'Pending',
    icon:Clock,
    value:1
  },
  {
    title:'Confirmed',
    icon:CheckCircle,
    value:2
  },
  {
    title:'Customers',
    icon:Users,
    value:100
  },
  {
    title:'Products',
    icon:Boxes,
    value:29
  },
  {
    title:'Revenue',
    icon:HandCoins,
    value:`${5300} MAD`
  },

];

export const orderStatus = [ 'all','pending','confirmed','shipped','delivered','cancelled']

export const mockOrders = [
  {
    id: "ORD-001",
    date: "2026-12-02",
    customer: {
      name: "Salma Bennani",
      email: "salma.bennani@gmail.com",
      phone: "+212 612 345 678",
      city: "Casablanca",
    },
    items: [
      {
        productId: 1,
        name: "Atlas Tote",
        variant: "Cognac",
        price: 1450,
        quantity: 1,
        image: "/assets/pBag.jpg",
      },
      {
        productId: 2,
        name: "Medina Wallet",
        variant: "Noir",
        price: 490,
        quantity: 2,
        image: "/assets/pWallet.jpg",
      },
      {
        productId: 3,
        name: "Leather Card Holder",
        variant: "Terracotta",
        price: 410,
        quantity: 1,
        image: "/assets/pCard.jpg",
      },
    ],
    subtotal: 2840,
    shipping: 30,
    total: 2870,
    status: "Pending",
    paymentMethod: "Cash on Delivery",
  },

  {
    id: "ORD-002",
    date: "2026-12-01",
    customer: {
      name: "Youssef Alaoui",
      email: "youssef.alaoui@gmail.com",
      phone: "+212 655 234 891",
      city: "Rabat",
    },
    items: [
      {
        productId: 2,
        name: "Medina Wallet",
        variant: "Noir",
        price: 490,
        quantity: 2,
        image: "/assets/pWallet.jpg",
      },
    ],
    subtotal: 980,
    shipping: 30,
    total: 1010,
    status: "Confirmed",
    paymentMethod: "Cash on Delivery",
  },

  {
    id: "ORD-003",
    date: "2026-11-30",
    customer: {
      name: "Imane Tazi",
      email: "imane.tazi@gmail.com",
      phone: "+212 677 890 123",
      city: "Marrakech",
    },
    items: [
      {
        productId: 4,
        name: "Souk Messenger",
        variant: "Tan",
        price: 1890,
        quantity: 1,
        image: "/assets/pBag.jpg",
      },
      {
        productId: 3,
        name: "Leather Card Holder",
        variant: "Black",
        price: 410,
        quantity: 1,
        image: "/assets/pCard.jpg",
      },
    ],
    subtotal: 2300,
    shipping: 0,
    total: 2300,
    status: "Shipped",
    paymentMethod: "Cash on Delivery",
  },

  {
    id: "ORD-004",
    date: "2026-11-29",
    customer: {
      name: "Karim El Idrissi",
      email: "karim.elidrissi@gmail.com",
      phone: "+212 698 123 456",
      city: "Fès",
    },
    items: [
      {
        productId: 5,
        name: "Riad Belt",
        variant: "Brown",
        price: 520,
        quantity: 1,
        image: "/assets/pBelt.jpg",
      },
    ],
    subtotal: 520,
    shipping: 30,
    total: 550,
    status: "Delivered",
    paymentMethod: "Cash on Delivery",
  },

  {
    id: "ORD-005",
    date: "2026-11-28",
    customer: {
      name: "Nadia Chraibi",
      email: "nadia.chraibi@gmail.com",
      phone: "+212 611 987 654",
      city: "Tanger",
    },
    items: [
      {
        productId: 3,
        name: "Leather Card Holder",
        variant: "Terracotta",
        price: 230,
        quantity: 3,
        image: "/assets/pCard.jpg",
      },
      {
        productId: 5,
        name: "Riad Belt",
        variant: "Brown",
        price: 520,
        quantity: 1,
        image: "/assets/pBelt.jpg",
      },
    ],
    subtotal: 1210,
    shipping: 30,
    total: 1240,
    status: "Cancelled",
    paymentMethod: "Cash on Delivery",
  },
];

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
    category: "Wallets",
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
    category: "Wallets",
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

