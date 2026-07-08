export type MenuTag = "spicy" | "vegetarian" | "bestseller";

export type MenuSectionId =
  | "breakfast-classics"
  | "benedicts"
  | "mexican-specialties"
  | "omelettes"
  | "pancakes-french-toast"
  | "lunch"
  | "sides"
  | "drinks-mimosas";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  tags?: MenuTag[];
  chefsPick?: boolean;
  image?: string;
}

export interface MenuSection {
  id: MenuSectionId;
  title: string;
  items: MenuItem[];
}

export const MENU_SECTIONS: MenuSection[] = [
  {
    id: "breakfast-classics",
    title: "Breakfast Classics",
    items: [
      {
        id: "bc-1",
        name: "Two-Egg Breakfast",
        description: "AA extra-large eggs any style with hash browns and toast.",
        price: 11.95,
        tags: ["bestseller"],
      },
      {
        id: "bc-2",
        name: "Steak & Eggs",
        description: "8oz sirloin with two eggs, hash browns, and toast.",
        price: 18.95,
        image: "/images/steak-and-eggs.jpg",
      },
      {
        id: "bc-3",
        name: "Biscuits & Gravy",
        description: "Homemade buttermilk biscuits smothered in sausage gravy.",
        price: 10.95,
        tags: ["bestseller"],
        chefsPick: true,
        image: "https://images.unsplash.com/photo-1552596233-07262e3bfa0a?w=600&q=80",
      },
      {
        id: "bc-4",
        name: "Corned Beef Hash",
        description: "Crispy corned beef with onions, peppers, and two eggs.",
        price: 13.95,
      },
      {
        id: "bc-5",
        name: "Breakfast Burrito",
        description: "Scrambled eggs, cheese, potatoes, and choice of meat in a flour tortilla.",
        price: 12.95,
        tags: ["spicy"],
        image: "/images/breakfast-burrito.jpg",
      },
    ],
  },
  {
    id: "benedicts",
    title: "Benedicts",
    items: [
      {
        id: "ben-1",
        name: "Classic Eggs Benedict",
        description: "Poached eggs, Canadian bacon, hollandaise on English muffin.",
        price: 14.95,
        tags: ["bestseller"],
        chefsPick: true,
        image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600&q=80",
      },
      {
        id: "ben-2",
        name: "Avocado Benedict",
        description: "Poached eggs, fresh avocado, and hollandaise on sourdough.",
        price: 15.95,
        tags: ["vegetarian"],
        image: "/images/avocado-benedict.jpg",
      },
      {
        id: "ben-3",
        name: "Southwest Benedict",
        description: "Poached eggs, green chile, chorizo, and chipotle hollandaise.",
        price: 15.95,
        tags: ["spicy"],
        image: "/images/southwest-benedict.jpg",
      },
      {
        id: "ben-4",
        name: "Smoked Salmon Benedict",
        description: "Poached eggs, smoked salmon, capers, and dill hollandaise.",
        price: 17.95,
        image: "/images/smoked-salmon-benedict.jpg",
      },
    ],
  },
  {
    id: "mexican-specialties",
    title: "Mexican Specialties",
    items: [
      {
        id: "mx-1",
        name: "Breakfast Tamales",
        description: "House-made tamales with scrambled eggs, cheese, and green chile.",
        price: 13.95,
        tags: ["bestseller", "spicy"],
        chefsPick: true,
        image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80",
      },
      {
        id: "mx-2",
        name: "Chile Relleno",
        description: "Roasted poblano stuffed with cheese, egg-battered, smothered in green chile.",
        price: 14.95,
        tags: ["spicy"],
      },
      {
        id: "mx-3",
        name: "Egg Quesadilla",
        description: "Flour tortilla with eggs, cheese, and your choice of fillings.",
        price: 11.95,
      },
      {
        id: "mx-4",
        name: "Huevos Rancheros",
        description: "Fried eggs on corn tortillas with ranchero sauce and refried beans.",
        price: 12.95,
        tags: ["spicy"],
      },
      {
        id: "mx-5",
        name: "Chilaquiles",
        description: "Crispy tortilla chips in red or green sauce with eggs and crema.",
        price: 13.95,
        tags: ["spicy"],
      },
    ],
  },
  {
    id: "omelettes",
    title: "Omelettes",
    items: [
      {
        id: "om-1",
        name: "Western Omelette",
        description: "Ham, bell peppers, onions, and cheddar cheese.",
        price: 13.95,
        tags: ["bestseller"],
      },
      {
        id: "om-2",
        name: "Veggie Omelette",
        description: "Mushrooms, spinach, tomatoes, peppers, and Swiss cheese.",
        price: 12.95,
        tags: ["vegetarian"],
        chefsPick: true,
        image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80",
      },
      {
        id: "om-3",
        name: "Denver Omelette",
        description: "Ham, onions, and bell peppers with American cheese.",
        price: 13.95,
      },
      {
        id: "om-4",
        name: "Build Your Own",
        description: "Three-egg omelette with your choice of up to four fillings.",
        price: 12.95,
      },
    ],
  },
  {
    id: "pancakes-french-toast",
    title: "Pancakes & French Toast",
    items: [
      {
        id: "pf-1",
        name: "Giant Cinnamon Roll",
        description: "Fresh-baked, warm, drizzled with cream cheese frosting.",
        price: 8.95,
        tags: ["bestseller"],
        chefsPick: true,
        image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600&q=80",
      },
      {
        id: "pf-2",
        name: "Buttermilk Pancakes",
        description: "Stack of three fluffy pancakes with butter and maple syrup.",
        price: 9.95,
      },
      {
        id: "pf-3",
        name: "Brioche French Toast",
        description: "Thick-cut brioche in cinnamon batter, served with maple syrup.",
        price: 10.95,
        tags: ["vegetarian"],
      },
      {
        id: "pf-4",
        name: "Blueberry Pancakes",
        description: "Buttermilk pancakes loaded with fresh blueberries.",
        price: 11.95,
        tags: ["vegetarian"],
      },
      {
        id: "pf-5",
        name: "Stuffed French Toast",
        description: "Cream cheese and strawberry stuffed brioche, dusted with powdered sugar.",
        price: 12.95,
        tags: ["vegetarian", "bestseller"],
      },
    ],
  },
  {
    id: "lunch",
    title: "Lunch",
    items: [
      {
        id: "ln-1",
        name: "Club Sandwich",
        description: "Triple-decker with turkey, bacon, lettuce, tomato, and mayo.",
        price: 13.95,
        tags: ["bestseller"],
      },
      {
        id: "ln-2",
        name: "Patty Melt",
        description: "Angus beef patty on grilled rye with Swiss and caramelized onions.",
        price: 14.95,
        chefsPick: true,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80",
      },
      {
        id: "ln-3",
        name: "Grilled Chicken Salad",
        description: "Mixed greens, grilled chicken, veggies, and house vinaigrette.",
        price: 13.95,
        tags: ["vegetarian"],
      },
      {
        id: "ln-4",
        name: "Soup & Half Sandwich",
        description: "Cup of soup of the day with your choice of half sandwich.",
        price: 11.95,
      },
    ],
  },
  {
    id: "sides",
    title: "Sides",
    items: [
      {
        id: "sd-1",
        name: "Hash Browns",
        description: "Crispy shredded potatoes, golden and seasoned.",
        price: 4.95,
      },
      {
        id: "sd-2",
        name: "Bacon (4 strips)",
        description: "Thick-cut, crispy bacon.",
        price: 5.95,
      },
      {
        id: "sd-3",
        name: "Fresh Fruit",
        description: "Seasonal fruit medley.",
        price: 5.95,
        tags: ["vegetarian"],
      },
      {
        id: "sd-4",
        name: "Toast",
        description: "White, wheat, sourdough, or rye.",
        price: 2.95,
        tags: ["vegetarian"],
      },
    ],
  },
  {
    id: "drinks-mimosas",
    title: "Drinks & Mimosas",
    items: [
      {
        id: "dr-1",
        name: "Bottomless Mimosas",
        description: "Fresh-squeezed OJ and sparkling wine — all morning long.",
        price: 15.95,
        tags: ["bestseller"],
        chefsPick: true,
        image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80",
      },
      {
        id: "dr-2",
        name: "Fresh-Squeezed Orange Juice",
        description: "Squeezed to order every morning — no concentrate, ever.",
        price: 4.95,
        tags: ["vegetarian"],
      },
      {
        id: "dr-3",
        name: "Coffee",
        description: "Locally roasted, bottomless refills.",
        price: 3.25,
        tags: ["vegetarian"],
      },
      {
        id: "dr-4",
        name: "Bloody Mary",
        description: "House-made mix with your choice of vodka.",
        price: 9.95,
      },
      {
        id: "dr-5",
        name: "Hot Chocolate",
        description: "Rich and creamy, topped with whipped cream.",
        price: 3.95,
        tags: ["vegetarian"],
      },
    ],
  },
];

export const MENU_NAV_ITEMS = MENU_SECTIONS.map((s) => ({
  id: s.id,
  label: s.title,
}));

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export const TAG_CONFIG: Record<
  MenuTag,
  { label: string; emoji: string; className: string }
> = {
  spicy: {
    label: "Spicy",
    emoji: "🌶",
    className: "bg-burnt/10 text-burnt border-burnt/20",
  },
  vegetarian: {
    label: "Vegetarian",
    emoji: "🥬",
    className: "bg-sage/15 text-sage border-sage/30",
  },
  bestseller: {
    label: "Bestseller",
    emoji: "⭐",
    className: "bg-yolk/20 text-coffee border-yolk/40",
  },
};
