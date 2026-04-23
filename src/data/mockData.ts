export interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  sku: string;
  lastUpdated: string;
}

export const MOCK_PRODUCTS: Product[] = [
  { 
    id: '1', 
    name: 'iPhone 15 Pro', 
    category: 'Electronics', 
    stock: 12, 
    price: 999, 
    sku: 'IPH15P-128-GR',
    lastUpdated: '2 hours ago'
  },
  { 
    id: '2', 
    name: 'MacBook Air M3', 
    category: 'Electronics', 
    stock: 5, 
    price: 1299, 
    sku: 'MBA-M3-13-SL',
    lastUpdated: '5 hours ago'
  },
  { 
    id: '3', 
    name: 'Coffee Beans (1kg)', 
    category: 'Groceries', 
    stock: 45, 
    price: 25, 
    sku: 'COF-BN-1KG',
    lastUpdated: 'Yesterday'
  },
  { 
    id: '4', 
    name: 'Stanley Tumbler', 
    category: 'Accessories', 
    stock: 0, 
    price: 45, 
    sku: 'STAN-TM-40',
    lastUpdated: '1 day ago'
  },
  { 
    id: '5', 
    name: 'Nike Air Max', 
    category: 'Footwear', 
    stock: 2, 
    price: 150, 
    sku: 'NIKE-AM-90',
    lastUpdated: '3 days ago'
  },
];
