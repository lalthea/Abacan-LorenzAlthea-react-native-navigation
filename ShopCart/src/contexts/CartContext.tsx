import React, { createContext, useContext, useState } from "react";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  specifications: string[];
  category: string;
}

interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  products: Product[];
  cart: CartItem[];
  addToCart: (product: Product) => void;
  increment: (id: string) => void;
  decrement: (id: string) => void;
  remove: (id: string) => void;
  clearCart: () => void;
  total: number;
  paymentMethod: 'cash' | 'card' | null;
  cardCode: string;
  setPaymentMethod: (method: 'cash' | 'card' | null) => void;
  setCardCode: (code: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const PRODUCTS: Product[] = [
  {
    id: "1",
    name: "The Great Gatsby",
    price: 250,
    image: "https://tse3.mm.bing.net/th/id/OIP.MSu1wkGWxI_-D58jiDFjogHaJt?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "A classic American novel set in the Jazz Age.",
    specifications: ["Author: F. Scott Fitzgerald", "Pages: 180", "Genre: Fiction"],
    category: "Books"
  },
  {
    id: "2",
    name: "To Kill a Mockingbird",
    price: 300,
    image: "https://cdn.britannica.com/21/182021-050-666DB6B1/book-cover-To-Kill-a-Mockingbird-many-1961.jpg",
    description: "A powerful story of racial injustice and childhood innocence.",
    specifications: ["Author: Harper Lee", "Pages: 281", "Genre: Fiction"],
    category: "Books"
  },
  {
    id: "3",
    name: "1984",
    price: 280,
    image: "https://th.bing.com/th/id/R.f1b4e91832c4615a43955f2d0f5d1795?rik=MW2%2bzNXYZBR9hw&riu=http%3a%2f%2fwww.bookerworm.com%2fimages%2f1984.jpg&ehk=l8MIFhiWt69hsoMix5qeAYOzlObLECDEUWhhsiywKk4%3d&risl=&pid=ImgRaw&r=0",
    description: "A dystopian novel about totalitarianism and surveillance.",
    specifications: ["Author: George Orwell", "Pages: 328", "Genre: Dystopian"],
    category: "Books"
  },
  {
    id: "4",
    name: "Pride and Prejudice",
    price: 270,
    image: "https://images-na.ssl-images-amazon.com/images/S/compressed.photo.goodreads.com/books/1653368758i/61157632.jpg",
    description: "A romantic novel exploring love, marriage, and social class.",
    specifications: ["Author: Jane Austen", "Pages: 279", "Genre: Romance"],
    category: "Books"
  },
  {
    id: "5",
    name: "The Catcher in the Rye",
    price: 290,
    image: "https://www.hachettebookgroup.com/wp-content/uploads/2017/06/9780316769488.jpg",
    description: "A coming-of-age story about teenage angst and alienation.",
    specifications: ["Author: J.D. Salinger", "Pages: 277", "Genre: Fiction"],
    category: "Books"
  },
  {
    id: "6",
    name: "Leather Journal",
    price: 150,
    image: "https://tse4.explicit.bing.net/th/id/OIP.G8G-PXb5kJ-UiCgyD6k42gHaF7?rs=1&pid=ImgDetMain&o=7&rm=3",
    description: "A premium leather-bound journal for writing and notes.",
    specifications: ["Pages: 200", "Type: Lined", "Material: Leather"],
    category: "Journals"
  },
  {
    id: "7",
    name: "Notebook",
    price: 80,
    image: "https://m.media-amazon.com/images/S/aplus-media/mg/4eb251b6-2e43-459a-9edb-760248ea331d.jpg",
    description: "A simple blank notebook for sketches and ideas.",
    specifications: ["Pages: 100", "Type: Blank", "Material: Paper"],
    category: "Journals"
  },
  {
    id: "8",
    name: "Planner",
    price: 200,
    image: "https://i5.walmartimages.com/seo/Meeting-Notebooks-for-Work-Daily-Planner-for-Project-Management-Office-Business-Note-Taking-Organizer-200-Pages-7-x-10-In_9746ec60-91ee-4392-b7bb-677b2dfeb803.2403b9ab9cdeb7ac558db0f5ace8901b.jpeg",
    description: "A yearly planner to organize your schedule.",
    specifications: ["Pages: 365", "Type: Monthly", "Features: Dated"],
    category: "Journals"
  },
  {
    id: "9",
    name: "Sketchbook",
    price: 120,
    image: "https://ae01.alicdn.com/kf/S1563317ae8b0420eb31d74a28245e1cbw/MIKAILAN-SketchBook-Hand-Sketching-Drawing-Notebook-Journal-Planner-For-Student-Artist-Painting-Art-Supplies-80Sheet-130g.jpg",
    description: "A blank sketchbook for artists and designers.",
    specifications: ["Pages: 150", "Type: Blank", "Material: Drawing Paper"],
    category: "Journals"
  },
  {
    id: "10",
    name: "Diary",
    price: 180,
    image: "https://m.media-amazon.com/images/I/81PwTJn0tdL._AC_SL1500_.jpg",
    description: "A personal diary for daily reflections.",
    specifications: ["Pages: 300", "Type: Dated", "Features: Lock"],
    category: "Journals"
  },
];

interface CartProviderProps {
  children: React.ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'card' | null>(null);
  const [cardCode, setCardCode] = useState('');

  const addToCart = (product: Product) => {
    setCart((prev: CartItem[]) => {
      const found = prev.find((p: CartItem) => p.id === product.id);
      if (found) {
        return prev.map((p: CartItem) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const increment = (id: string) =>
    setCart((p: CartItem[]) =>
      p.map((i: CartItem) =>
        i.id === id ? { ...i, quantity: i.quantity + 1 } : i
      )
    );

  const decrement = (id: string) =>
    setCart((p: CartItem[]) =>
      p
        .map((i: CartItem) =>
          i.id === id ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i: CartItem) => i.quantity > 0)
    );

  const remove = (id: string) =>
    setCart((prev: CartItem[]) => prev.filter((item: CartItem) => item.id !== id));

  const clearCart = () => setCart([]);

  const total = cart.reduce(
    (s: number, i: CartItem) => s + i.price * i.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{ products: PRODUCTS, cart, addToCart, increment, decrement, remove, clearCart, total, paymentMethod, cardCode, setPaymentMethod, setCardCode }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
};
