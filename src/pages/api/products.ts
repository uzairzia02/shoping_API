import type { NextApiRequest, NextApiResponse } from "next";

type Product = {
  id: number;
  name: string;
  price: number;
  category: string;
  details: string;
};

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse<Product[]>
) {
  const products: Product[] = [
    // Men Apparel (1–5)
    { id: 1, name: "Formal Shirt", price: 40, category: "Men Apparel", details: "Classic cotton shirt for office wear." },
    { id: 2, name: "Casual T-Shirt", price: 20, category: "Men Apparel", details: "Comfortable cotton t-shirt for daily use." },
    { id: 3, name: "Denim Jeans", price: 55, category: "Men Apparel", details: "Slim fit denim jeans for men." },
    { id: 4, name: "Blazer", price: 120, category: "Men Apparel", details: "Stylish blazer for formal occasions." },
    { id: 5, name: "Sweater", price: 45, category: "Men Apparel", details: "Wool sweater for winter wear." },

    // Boys' Apparel (6–10)
    { id: 6, name: "Boys Polo Shirt", price: 18, category: "Boys' Apparel", details: "Soft polo shirt for boys." },
    { id: 7, name: "Boys Jeans", price: 25, category: "Boys' Apparel", details: "Durable jeans for boys." },
    { id: 8, name: "Boys Hoodie", price: 30, category: "Boys' Apparel", details: "Comfortable hoodie for school wear." },
    { id: 9, name: "Boys Shorts", price: 15, category: "Boys' Apparel", details: "Casual shorts for summer." },
    { id: 10, name: "Boys Jacket", price: 35, category: "Boys' Apparel", details: "Warm jacket for outdoor play." },

    // Girls Apparel (11–15)
    { id: 11, name: "Girls Dress", price: 28, category: "Girls Apparel", details: "Floral printed summer dress." },
    { id: 12, name: "Girls Skirt", price: 22, category: "Girls Apparel", details: "Trendy denim skirt for girls." },
    { id: 13, name: "Girls T-Shirt", price: 18, category: "Girls Apparel", details: "Cotton t-shirt with cute prints." },
    { id: 14, name: "Girls Sweater", price: 27, category: "Girls Apparel", details: "Warm wool sweater for winter." },
    { id: 15, name: "Girls Leggings", price: 20, category: "Girls Apparel", details: "Stretchy leggings for casual wear." },

    // Ladies Apparel (16–20)
    { id: 16, name: "Ladies Kurti", price: 35, category: "Ladies Apparel", details: "Elegant embroidered kurti." },
    { id: 17, name: "Ladies Saree", price: 80, category: "Ladies Apparel", details: "Traditional silk saree." },
    { id: 18, name: "Ladies Jeans", price: 45, category: "Ladies Apparel", details: "Slim fit jeans for women." },
    { id: 19, name: "Ladies Blouse", price: 30, category: "Ladies Apparel", details: "Stylish blouse with lace design." },
    { id: 20, name: "Ladies Abaya", price: 60, category: "Ladies Apparel", details: "Modern abaya with embroidery." },

    // Crockery (21–25)
    { id: 21, name: "Dinner Set", price: 100, category: "Crockery", details: "12-piece ceramic dinner set." },
    { id: 22, name: "Tea Set", price: 60, category: "Crockery", details: "Porcelain tea set with 6 cups." },
    { id: 23, name: "Serving Bowl", price: 25, category: "Crockery", details: "Glass serving bowl for dining." },
    { id: 24, name: "Cutlery Set", price: 40, category: "Crockery", details: "Stainless steel 24-piece cutlery set." },
    { id: 25, name: "Glass Set", price: 20, category: "Crockery", details: "Set of 6 drinking glasses." },

    // Electronics (26–30)
    { id: 26, name: "Laptop", price: 1000, category: "Electronics", details: "High-performance laptop for work and gaming." },
    { id: 27, name: "Smartphone", price: 600, category: "Electronics", details: "Latest model smartphone with fast processor." },
    { id: 28, name: "Smartwatch", price: 200, category: "Electronics", details: "Track your health and fitness with this smartwatch." },
    { id: 29, name: "Bluetooth Speaker", price: 120, category: "Electronics", details: "Portable speaker with waterproof design." },
    { id: 30, name: "LED TV", price: 750, category: "Electronics", details: "50-inch 4K Ultra HD smart TV." },

    // Jewellery (31–35)
    { id: 31, name: "Gold Ring", price: 300, category: "Jewellery", details: "22K gold ring for special occasions." },
    { id: 32, name: "Silver Necklace", price: 150, category: "Jewellery", details: "Elegant silver chain necklace." },
    { id: 33, name: "Diamond Earrings", price: 500, category: "Jewellery", details: "Shiny diamond-studded earrings." },
    { id: 34, name: "Pearl Bracelet", price: 120, category: "Jewellery", details: "Classic pearl bracelet for women." },
    { id: 35, name: "Anklet", price: 60, category: "Jewellery", details: "Trendy silver anklet for casual wear." },

    // Cosmetics (36–40)
    { id: 36, name: "Lipstick", price: 25, category: "Cosmetics", details: "Matte finish long-lasting lipstick." },
    { id: 37, name: "Foundation", price: 40, category: "Cosmetics", details: "Full coverage foundation for all skin types." },
    { id: 38, name: "Mascara", price: 18, category: "Cosmetics", details: "Waterproof mascara for bold lashes." },
    { id: 39, name: "Face Cream", price: 30, category: "Cosmetics", details: "Moisturizing face cream with SPF." },
    { id: 40, name: "Nail Polish Set", price: 20, category: "Cosmetics", details: "Pack of 6 trendy nail polish colors." },

    // Toys (41–45)
    { id: 41, name: "Toy Car", price: 15, category: "Toys", details: "Remote-controlled toy car." },
    { id: 42, name: "Doll", price: 25, category: "Toys", details: "Fashion doll with accessories." },
    { id: 43, name: "Lego Set", price: 60, category: "Toys", details: "Creative Lego building blocks." },
    { id: 44, name: "Puzzle Game", price: 18, category: "Toys", details: "100-piece educational puzzle." },
    { id: 45, name: "Stuffed Bear", price: 20, category: "Toys", details: "Soft teddy bear for kids." },

    // Infants (46–50)
    { id: 46, name: "Baby Romper", price: 12, category: "Infants", details: "Soft cotton romper for newborns." },
    { id: 47, name: "Baby Bottle", price: 8, category: "Infants", details: "BPA-free feeding bottle." },
    { id: 48, name: "Baby Stroller", price: 150, category: "Infants", details: "Lightweight stroller for infants." },
    { id: 49, name: "Baby Blanket", price: 25, category: "Infants", details: "Warm fleece blanket for babies." },
    { id: 50, name: "Baby Shoes", price: 18, category: "Infants", details: "Soft sole shoes for babies." },
  ];

  res.status(200).json(products);
}
