import profile_icon from './profile-icon.jpg'
import support_icon  from './support-icon.jpg'
import hero_jpg from './hero.webp'
import cart_icon from './cart-icon.png'
import quality_icon from './quality-icon.webp'
import exchang_icon from './exchange-icon.png'
import dropdown_icon from './dropdown.png'
import menu_icon from './menu-icon.png'
import contact_img from './contact_img.avif'
import about_img from './about_img.avif'
import razorpay_logo from './rozarpay-logo.png'
import stripe_logo from './strip-logo.jpg'
import cross_icon from './cross-icon.jpg'
import logo from './logo.png'
import exchange_icon from './exchange-icon.png'
import search_icon from './search-icon.jpg'
import star_icon from './star_icon.png'
import star_dull_icon from './star_dull_icon.png'
import bin_icon  from './bin_icon.png'

import bangle1 from "./bangle1.jpg"
import b1_a from "./b1-a.jpg"
import b1_b from "./b1.b.jpg"
import bangle2 from "./bangle2.jpg"
import bangle3 from "./bangle3.jpg"
import bangle4 from "./bangle4.jpg"

import earing1 from "./earing1.jpg"
import earing2 from "./earing2.jpg"
import earing3 from "./earing3.jpg"
import earing4 from "./earing4.jpg"

import mala1 from "./mala1.jpg"
import mala2 from "./mala2.jpg"
import mala3 from "./mala3.jpg"
import mala4 from "./mala4.jpg"

import ring1 from "./ring1.jpg"
import ring2 from "./ring2.jpg"
import ring3 from "./ring3.jpg"
import ring4 from "./ring4.jpg"

import Men_J from "./Men_J.webp"
import Men_J2 from "./Men_J2.webp"
import Men_J3 from "./Men_J3.webp"

import kids_J from "./kids_J.webp"
import kids_J2 from "./kids_J2.webp"
import kids_J3 from "./kids_J3.webp"
import kids_j4 from "./kids_j4.webp"

export const assets = {
    logo,
    hero_jpg,
    cart_icon,
    dropdown_icon,
    exchange_icon,
    profile_icon,
    quality_icon,
    support_icon,
    search_icon,
    contact_img,
    about_img,
    razorpay_logo,
    stripe_logo,
    cross_icon,
    menu_icon,
    star_icon,
    star_dull_icon,
    bin_icon,

    bangle1,
    b1_a,
    b1_b,
    bangle2,
    bangle3,
    bangle4,

    earing1,
    earing2,
    earing3,
    earing4,
    

    mala1,
    mala2,
    mala3,
    mala4,

    ring1,
    ring2,
    ring3,
    ring4,

  Men_J,
  Men_J2,
  Men_J3,

  kids_J,
  kids_J2,
  kids_J3,
  kids_j4,
}

 export const products = [

{
_id:"0",
name:"Silver Stone Bangles",
price:279,
image:[assets.bangle1,b1_a,b1_b],
category:"Bangles",
subCategory:"Women",
bestseller:true,
description: "Elegant silver stone bangles designed with a beautiful traditional finish, perfect for everyday wear and special occasions."
},

{
_id:"1",
name:"Golden Bangles",
price:599,
image:[assets.bangle2],
category:"Bangles",
bestseller:false,
description: "Classic golden bangles with a stylish and graceful design that adds a touch of elegance to any traditional outfit."
},

{
_id:"2",
name:"Color Bangles",
price:499,
image:[assets.bangle3],
category:"Bangles",
subCategory:"Women",
bestseller:true,
description: "Colorful and attractive bangles designed to complement both ethnic and modern outfits with a vibrant look."


},
  
{
_id:"3",
name:"Emerald Bangles",
price:899,
image:[assets.bangle4],
category:"Bangles",
subCategory:"Women",
bestseller:false,
  description: "Beautiful emerald-inspired bangles featuring a rich and elegant look, ideal for festive celebrations and parties."
},

{
_id:"4",
name:"Pearl Earrings",
price:899,
image:[assets.earing1],
category:"Earrings",
subCategory:"Women",
bestseller:true,
  description: "Elegant pearl earrings with a timeless design, perfect for adding a sophisticated touch to your everyday or festive look."
},

{
_id:"5",
name:"Lotus Earrings",
price:999,
image:[assets.earing2],
category:"Earrings",
subCategory:"Women",
bestseller:true,
description: "Lotus Earrings."

},

{
_id:"6",
name:"Mirror Earrings",
price:199,
image:[assets.earing3],
category:"Earrings",
subCategory:"Women",
bestseller:false,
description: "stylish mirror earrings"

},

{
_id:"7",
name:"Royal Chandbali",
price:399,
image:[assets.earing4],
category:"Earrings",
subCategory:"Women",
bestseller:true,
description: "Royal Chandbali earrings inspired by traditional Indian jewellery, designed to create an elegant and graceful statement."

},

{
_id:"8",
name:"Traditional Necklace",
price:299,
image:[assets.mala1],
category:"Necklace",
subCategory:"Women",

bestseller:true,
  description: "A traditional necklace with a graceful ethnic design, perfect for weddings, festivals, and special cultural occasions."
},

{
_id:"9",
name:"Layer Necklace",
price:999,
image:[assets.mala2],
category:"Necklace",
subCategory:"Women",
bestseller:false,
description: "A stylish layered necklace designed to give your outfit a fashionable and elegant appearance."

},
{
  _id: "10",
  name: "Fancy High Gold Kundan Mala Set",
  price: 299,
  image: [assets.mala3],
  category: "Necklace",
  subCategory: "Women",
  bestseller: true,
   description: "A fancy Kundan mala set featuring a luxurious traditional appearance, perfect for weddings and festive celebrations."

},

{
  _id: "11",
  name: "Ruby Beads Bridal Necklace",
  price: 899,
  image: [assets.mala4],
  category: "Necklace",
  subCategory: "Women",
  bestseller: true,
  description: "A beautiful bridal necklace featuring ruby-inspired beads and an elegant traditional design for special occasions."
},


{
  _id: "12",
  name: "Diamond Solitaire Ring",
  price: 3499,
  image: [assets.ring1],
  category: "Rings",
  subCategory: "Women",
  sizes: ["6", "7", "8", "9"],
  bestseller: true,
   description: "Elegant rose gold ring featuring a sparkling central diamond surrounded by smaller diamonds for a luxurious look."
},

{
  _id: "13",
  name: "Luxury Diamond Ring Collection",
  price: 4599,
  image: [assets.ring2],
  category: "Rings",
  subCategory: "Women",
  sizes: ["6", "7", "8", "9"],
  bestseller: true,
   description: "A luxurious diamond-inspired ring designed with a premium look, perfect for parties, celebrations, and special moments."
 
},
{
    _id: "14",
    name: "Elegent Gold Plated Ring",
    price: 1999,
    image: [assets.ring3],
    category: "Rings",
    subCategory: "Women",
    bestseller: true,
    description: "An elegant gold-plated ring with a refined design that adds a sophisticated finish to both traditional and modern outfits."

},
{
    _id: "15",
    name:"Classic Solitaire Ring",
    price: 2999,
    image: [assets.ring4],
    category: "Rings",
    subCategory: "Women",
    bestseller: true,
    description: "A classic solitaire-style ring with a simple and elegant appearance, suitable for daily wear and memorable occasions."

},

{
  _id: "16",
  name: "Men's Silver Pendant Chain",
  price: 2499,
  image: [assets.Men_J],
  category: "Necklace",
  subCategory: "Men",
  bestseller: true,
description: "A stylish silver pendant chain for men, designed with a modern look that works perfectly with casual and formal outfits."

},

{
  _id: "17",
  name: "Classic Gold Chain for Men",
  price: 1999,
  image: [assets.Men_J2],
  category: "Necklace",
  subCategory: "Men",
  bestseller: false,
  description: "A classic gold-style chain for men with a clean and timeless design, suitable for everyday wear and special occasions."


},

{
  _id: "18",
  name: "Stylish Layered Chain for Men",
  price: 2299,
  image: [assets.Men_J3],
  category: "Necklace",
  subCategory: "Men",
  bestseller: true,
  description: "A fashionable layered chain designed for men who prefer a modern and stylish jewellery look."


},

{
  _id: "19",
  name: "Pearl Butterfly Jewellery Set",
  price: 1499,
  image: [assets.kids_J],
  category: "Jewellery Set",
  subCategory: "Kids",
  bestseller: true,
  description: "A cute butterfly-themed jewellery set decorated with pearl-inspired details, specially designed for kids."
},

{
  _id: "20",
  name: "Colorful Flower Charm Necklace",
  price: 999,
  image: [assets.kids_J2],
  category: "Necklace",
  subCategory: "Kids",
  bestseller: false,
  description: "A colorful flower charm necklace with a playful design that makes a lovely accessory for kids."

},

{
  _id: "21",
  name: "Black Bead Bracelet for Kids",
  price: 699,
  image: [assets.kids_J3],
  category: "Bracelets",
  subCategory: "Kids",
  bestseller: true,
   description: "A simple and stylish black bead bracelet designed especially for kids, perfect for adding a cute finishing touch."


},

{
  _id: "22",
  name: "Kids Jewellery Collection Set",
  price: 1299,
  image: [assets.kids_j4],
  category: "Jewellery Set",
  subCategory: "Kids",
  bestseller: true,
  description: "A fun and attractive jewellery collection set for kids, featuring beautiful designs suitable for parties and celebrations."

}
 ]
  