export const menuData = [
  // Signature Coffee
  { id: 'signature-brew', name: 'Signature Brew', reg: 119, large: 149, description: 'Our house roast with smooth caramel and toasted nuts.', category: 'Signature Coffee', image: 'https://source.unsplash.com/random/400x400?coffee' },
  { id: 'brew-district-special', name: 'Brew District Special', reg: 139, large: 169, description: 'A bold signature blend with chocolate and spice notes.', category: 'Signature Coffee', image: 'https://source.unsplash.com/random/400x400?coffee,dark' },
  { id: 'house-blend', name: 'House Blend', reg: 129, large: 159, description: 'Balanced coffee with sweet toffee and bright fruit highlights.', category: 'Signature Coffee', image: 'https://source.unsplash.com/random/400x400?coffee,blend' },

  // Espresso Bar
  { id: 'espresso-single', name: 'Espresso (Single)', price: 99, description: 'Clean, concentrated shot with a rich crema.', category: 'Espresso Bar', image: 'https://source.unsplash.com/random/400x400?espresso' },
  { id: 'espresso-double', name: 'Espresso (Double)', price: 129, description: 'A fuller, bolder espresso for extra energy.', category: 'Espresso Bar', image: 'https://source.unsplash.com/random/400x400?espresso,shot' },
  { id: 'americano', name: 'Americano', price: 119, description: 'Espresso diluted with hot water for a smooth sip.', category: 'Espresso Bar', image: 'https://source.unsplash.com/random/400x400?americano' },
  { id: 'macchiato', name: 'Macchiato', price: 129, description: 'Espresso topped with a touch of foamed milk.', category: 'Espresso Bar', image: 'https://source.unsplash.com/random/400x400?macchiato' },
  { id: 'cortado', name: 'Cortado', price: 139, description: 'A balanced espresso and warm milk pairing.', category: 'Espresso Bar', image: 'https://source.unsplash.com/random/400x400?cortado' },
  { id: 'flat-white', name: 'Flat White', price: 169, description: 'Velvety steamed milk over a rich espresso base.', category: 'Espresso Bar', image: 'https://source.unsplash.com/random/400x400?flat,white' },

  // Milk Coffee
  { id: 'cappuccino', name: 'Cappuccino', price: 149, description: 'Classic espresso with silky milk foam.', category: 'Milk Coffee', image: 'https://source.unsplash.com/random/400x400?cappuccino' },
  { id: 'latte', name: 'Latte', price: 159, description: 'Smooth milk and espresso with a creamy finish.', category: 'Milk Coffee', image: 'https://source.unsplash.com/random/400x400?latte' },
  { id: 'mocha', name: 'Mocha', price: 179, description: 'Chocolate sweetness meets rich coffee.', category: 'Milk Coffee', image: 'https://source.unsplash.com/random/400x400?mocha' },
  { id: 'caramel-latte', name: 'Caramel Latte', price: 189, description: 'Sweet caramel and espresso with layered milk.', category: 'Milk Coffee', image: 'https://source.unsplash.com/random/400x400?caramel,latte' },
  { id: 'vanilla-latte', name: 'Vanilla Latte', price: 189, description: 'A fragrant vanilla twist on a classic latte.', category: 'Milk Coffee', image: 'https://source.unsplash.com/random/400x400?vanilla,latte' },
  { id: 'hazelnut-latte', name: 'Hazelnut Latte', price: 199, description: 'Nutty aroma blended with steamed milk.', category: 'Milk Coffee', image: 'https://source.unsplash.com/random/400x400?hazelnut,latte' },

  // Cold Coffee
  { id: 'classic-cold-coffee', name: 'Classic Cold Coffee', price: 159, description: 'Chilled coffee with a creamy finish.', category: 'Cold Coffee', image: 'https://source.unsplash.com/random/400x400?cold,coffee' },
  { id: 'cold-mocha', name: 'Cold Mocha', price: 179, description: 'Iced mocha with rich chocolate notes.', category: 'Cold Coffee', image: 'https://source.unsplash.com/random/400x400?iced,mocha' },
  { id: 'iced-latte', name: 'Iced Latte', price: 169, description: 'Cool espresso with chilled milk.', category: 'Cold Coffee', image: 'https://source.unsplash.com/random/400x400?iced,latte' },
  { id: 'caramel-frappe', name: 'Caramel Frappe', price: 209, description: 'Blended coffee with caramel sweetness.', category: 'Cold Coffee', image: 'https://source.unsplash.com/random/400x400?caramel,frappe' },
  { id: 'java-chip-frappe', name: 'Java Chip Frappe', price: 229, description: 'Crunchy chocolate chips in a frosty frappe.', category: 'Cold Coffee', image: 'https://source.unsplash.com/random/400x400?java,chip' },
  { id: 'oreo-frappe', name: 'Oreo Frappe', price: 219, description: 'Cookies and cream blended with chilled coffee.', category: 'Cold Coffee', image: 'https://source.unsplash.com/random/400x400?oreo,frappe' },
  
  // Tea Collection
  { id: 'masala-chai', name: 'Masala Chai', price: 79, description: 'Spiced tea brewed with warming aromatics.', category: 'Tea Collection', image: 'https://source.unsplash.com/random/400x400?masala,chai' },
  { id: 'ginger-tea', name: 'Ginger Tea', price: 79, description: 'Bright ginger notes with a soothing finish.', category: 'Tea Collection', image: 'https://source.unsplash.com/random/400x400?ginger,tea' },
  { id: 'lemon-tea', name: 'Lemon Tea', price: 89, description: 'Zesty citrus tea for a fresh pick-me-up.', category: 'Tea Collection', image: 'https://source.unsplash.com/random/400x400?lemon,tea' },
  { id: 'green-tea', name: 'Green Tea', price: 99, description: 'Light and refreshing with gentle herbal notes.', category: 'Tea Collection', image: 'https://source.unsplash.com/random/400x400?green,tea' },
  { id: 'earl-grey', name: 'Earl Grey', price: 129, description: 'Bergamot-infused classic black tea.', category: 'Tea Collection', image: 'https://source.unsplash.com/random/400x400?earl,grey' },
  { id: 'english-breakfast', name: 'English Breakfast', price: 129, description: 'Strong breakfast tea that pairs with pastries.', category: 'Tea Collection', image: 'https://source.unsplash.com/random/400x400?english,breakfast' },

  // Quick Bites
  { id: 'veg-sandwich', name: 'Veg Sandwich', price: 119, description: 'Fresh veggies and herbs on toasted bread.', category: 'Quick Bites', image: 'https://source.unsplash.com/random/400x400?veg,sandwich' },
  { id: 'grilled-cheese-sandwich', name: 'Grilled Cheese Sandwich', price: 149, description: 'Melted cheese in a buttery grilled sandwich.', category: 'Quick Bites', image: 'https://source.unsplash.com/random/400x400?grilled,cheese' },
  { id: 'paneer-sandwich', name: 'Paneer Sandwich', price: 169, description: 'Spiced paneer stacked with crisp greens.', category: 'Quick Bites', image: 'https://source.unsplash.com/random/400x400?paneer,sandwich' },
];
