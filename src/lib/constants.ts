export const ORDER_URL = "https://www.spoton.com/order/eggingtons-casper";
export const MENU_URL = "/menu";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=229+E+2nd+St,+Casper,+WY+82601";
export const PHONE = "(307) 265-8700";
export const PHONE_HREF = "tel:+13072658700";
export const ADDRESS = "229 E 2nd St, Casper, WY";
export const ESTABLISHED_YEAR = "1985";

export type DishCategory =
  | "all"
  | "breakfast-classics"
  | "benedicts"
  | "mexican-specialties"
  | "sweet-stuff"
  | "lunch"
  | "drinks-mimosas";

export interface Dish {
  id: string;
  name: string;
  description: string;
  category: Exclude<DishCategory, "all">;
  tag?: string;
  image: string;
}

export const CATEGORIES: { id: DishCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "breakfast-classics", label: "Breakfast Classics" },
  { id: "benedicts", label: "Benedicts" },
  { id: "mexican-specialties", label: "Mexican Specialties" },
  { id: "sweet-stuff", label: "Sweet Stuff" },
  { id: "lunch", label: "Lunch" },
  { id: "drinks-mimosas", label: "Drinks & Mimosas" },
];

export const DISHES: Dish[] = [
  {
    id: "1",
    name: "Eggs Benedict",
    description: "Poached eggs, Canadian bacon, hollandaise on toasted English muffin.",
    category: "benedicts",
    tag: "Bestseller",
    image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=600&q=80",
  },
  {
    id: "2",
    name: "Breakfast Tamales",
    description: "House-made tamales with scrambled eggs, cheese, and green chile.",
    category: "mexican-specialties",
    tag: "Fan Favorite",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=600&q=80",
  },
  {
    id: "3",
    name: "Giant Cinnamon Roll",
    description: "Fresh-baked, warm, and drizzled with cream cheese frosting.",
    category: "sweet-stuff",
    tag: "Must Try",
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=600&q=80",
  },
  {
    id: "4",
    name: "Bottomless Mimosas",
    description: "Fresh-squeezed orange juice and sparkling wine — all morning long.",
    category: "drinks-mimosas",
    tag: "Bottomless",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80",
  },
  {
    id: "5",
    name: "Two-Egg Breakfast",
    description: "AA extra-large eggs any style with hash browns and toast.",
    category: "breakfast-classics",
    image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&q=80",
  },
  {
    id: "6",
    name: "Chile Relleno",
    description: "Roasted poblano stuffed with cheese, egg-battered and smothered in green chile.",
    category: "mexican-specialties",
    tag: "Spicy",
    image: "https://images.unsplash.com/photo-1599974579688-8dbddbcc6d4f?w=600&q=80",
  },
  {
    id: "7",
    name: "Egg Quesadilla",
    description: "Flour tortilla filled with eggs, cheese, and your choice of fillings.",
    category: "mexican-specialties",
    image: "https://images.unsplash.com/photo-1618040996337-56904b7850b9?w=600&q=80",
  },
  {
    id: "8",
    name: "French Toast",
    description: "Thick-cut brioche dipped in cinnamon batter, served with maple syrup.",
    category: "sweet-stuff",
    image: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=600&q=80",
  },
  {
    id: "9",
    name: "Club Sandwich",
    description: "Triple-decker with turkey, bacon, lettuce, tomato, and mayo.",
    category: "lunch",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=600&q=80",
  },
  {
    id: "10",
    name: "Fresh-Squeezed OJ",
    description: "Squeezed to order every morning — no concentrate, ever.",
    category: "drinks-mimosas",
    tag: "Fresh",
    image: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=600&q=80",
  },
  {
    id: "11",
    name: "Huevos Rancheros",
    description: "Fried eggs on corn tortillas with ranchero sauce and refried beans.",
    category: "mexican-specialties",
    tag: "Spicy",
    image: "https://images.unsplash.com/photo-1582169296194-e4d644f840e9?w=600&q=80",
  },
  {
    id: "12",
    name: "Avocado Benedict",
    description: "Poached eggs, fresh avocado, and hollandaise on sourdough.",
    category: "benedicts",
    image: "https://images.unsplash.com/photo-1723376674420-0c2f0c8b0e0a?w=600&q=80",
  },
];

export const HERO_CARDS = [
  {
    id: "benedict",
    caption: "Fan Favorite",
    label: "Eggs Benedict",
    image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=400&q=80",
    rotation: -4,
    floatDuration: 4.5,
    floatDelay: 0,
    position: "top-[12%] left-[4%] md:left-[6%]",
    mobileOrder: 1,
  },
  {
    id: "tamales",
    caption: "House Special",
    label: "Breakfast Tamales",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80",
    rotation: 5,
    floatDuration: 5.2,
    floatDelay: 0.8,
    position: "top-[8%] right-[4%] md:right-[8%]",
    mobileOrder: 2,
  },
  {
    id: "cinnamon",
    caption: "Must Try",
    label: "Giant Cinnamon Roll",
    image: "https://images.unsplash.com/photo-1509365465985-25d11c17e812?w=400&q=80",
    rotation: -3,
    floatDuration: 4.8,
    floatDelay: 1.2,
    position: "bottom-[18%] left-[6%] md:left-[10%]",
    mobileOrder: 3,
  },
  {
    id: "mimosas",
    caption: "Bottomless",
    label: "Bottomless Mimosas",
    image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&q=80",
    rotation: 6,
    floatDuration: 5.5,
    floatDelay: 0.4,
    position: "bottom-[14%] right-[5%] md:right-[10%]",
    mobileOrder: 4,
  },
];
