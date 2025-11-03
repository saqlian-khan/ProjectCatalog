export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  category: string;
  description: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 99.99,
    image: 'https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Entertainment/Headphones%20and%20Earphones/Images/308673_jxaozj.png?tr=w-640',
    category: 'Electronics',
    description: 'High-quality wireless headphones with noise cancellation.',
  },
  {
    id: 2,
    name: 'Smartphone Case',
    price: 19.99,
    image: 'https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Communication/Cases%20and%20Covers/Images/311006_aivhzc.png?tr=w-640',
    category: 'Accessories',
    description: 'Protective case for smartphones with stylish design.',
  },
  {
    id: 3,
    name: 'Laptop Stand',
    price: 49.99,
    image: 'https://media-ik.croma.com/prod/https://media.tatacroma.com/Croma%20Assets/Computers%20Peripherals/Computer%20Accessories%20and%20Tablets%20Accessories/Images/252045_0_gyj7k2.png?tr=w-400',
    category: 'Electronics',
    description: 'Adjustable laptop stand for better ergonomics.',
  },
  {
    id: 4,
    name: 'Coffee Mug',
    price: 9.99,
    image: 'https://pebel.in/cdn/shop/files/pastel_green_only_550x.jpg?v=1752650632',
    category: 'Kitchen',
    description: 'Ceramic coffee mug with fun design.',
  },
  {
    id: 5,
    name: 'Running Shoes',
    price: 79.99,
    image: 'https://static.nike.com/a/images/t_web_pdp_936_v2/f_auto/6b88cd96-20c5-43c1-8645-38d1aaac0946/PEGASUS+EASYON.png',
    category: 'Sports',
    description: 'Comfortable running shoes for all terrains.',
  },
  {
    id: 6,
    name: 'Desk Lamp',
    price: 29.99,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT951TaZBOJmrv7EpCT-adj56YzrLNHLoOqeg&s',
    category: 'Home',
    description: 'LED desk lamp with adjustable brightness.',
  },

  {
    id: 7,
    name: 'Speakers',
    price: 29.99,
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQBrrFjl2u16sWGtn44Ra0z_8m7OHX7kFgp_Q&s',
    category: 'Electronics',
    description: 'Dolby audio speakers with 5.1 channel.',
  },

  {
    id: 8,
    name: 'Desk Table',
    price: 409.99,
    image: 'https://images.woodenstreet.de/image/cache/data/dining-tables/tim-extendable-revised/honey/updated/new-logo/1-810x702.jpg',
    category: 'Home',
    description: 'Tim Extendable 4 Seater Dining Table (Honey Finish).',
  }
];