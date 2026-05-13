const foodDB = {

  // 🍌 Fruits
  banana: { calories: 89, protein: 1.1, fat: 0.3, carbs: 23 },
  apple: { calories: 52, protein: 0.3, fat: 0.2, carbs: 14 },
  orange: { calories: 47, protein: 0.9, fat: 0.1, carbs: 12 },
  mango: { calories: 60, protein: 0.8, fat: 0.4, carbs: 15 },
  grapes: { calories: 69, protein: 0.7, fat: 0.2, carbs: 18 },
   strawberry: { calories: 32, protein: 0.7, fat: 0.3, carbs: 8 },
  watermelon: { calories: 30, protein: 0.6, fat: 0.2, carbs: 8 },
  pineapple: { calories: 50, protein: 0.5, fat: 0.1, carbs: 13 },
  papaya: { calories: 43, protein: 0.5, fat: 0.3, carbs: 11 },
  guava: { calories: 68, protein: 2.6, fat: 1, carbs: 14 },
  kiwi: { calories: 61, protein: 1.1, fat: 0.5, carbs: 15 },
  pear: { calories: 57, protein: 0.4, fat: 0.1, carbs: 15 },
  peach: { calories: 39, protein: 0.9, fat: 0.3, carbs: 10 },
  cherry: { calories: 50, protein: 1, fat: 0.3, carbs: 12 },
  pomegranate: { calories: 83, protein: 1.7, fat: 1.2, carbs: 19 },
  litchi: { calories: 66, protein: 0.8, fat: 0.4, carbs: 17 },
  coconut: { calories: 354, protein: 3.3, fat: 33, carbs: 15 },
  avocado: { calories: 160, protein: 2, fat: 15, carbs: 9 },
  blueberry: { calories: 57, protein: 0.7, fat: 0.3, carbs: 14 },
  raspberry: { calories: 52, protein: 1.2, fat: 0.7, carbs: 12 },

  // 🥛 Dairy
  milk: { calories: 42, protein: 3.4, fat: 1, carbs: 5 },
  curd: { calories: 61, protein: 3.5, fat: 3.3, carbs: 4.7 },
  paneer: { calories: 265, protein: 18, fat: 20, carbs: 3 },
  cheese: { calories: 402, protein: 25, fat: 33, carbs: 1.3 },

  // 🍚 Indian staples
  rice: { calories: 130, protein: 2.7, fat: 0.3, carbs: 28 },
  roti: { calories: 104, protein: 3, fat: 3, carbs: 15 },
  chapati: { calories: 104, protein: 3, fat: 3, carbs: 15 },
  dal: { calories: 116, protein: 9, fat: 1, carbs: 20 },

  // 🍗 Protein foods
  egg: { calories: 155, protein: 13, fat: 11, carbs: 1.1 },
  chicken: { calories: 165, protein: 31, fat: 3.6, carbs: 0 },
  fish: { calories: 206, protein: 22, fat: 12, carbs: 0 },
  mutton: { calories: 294, protein: 25, fat: 21, carbs: 0 },

  // 🍔 Fast food
  burger: { calories: 295, protein: 17, fat: 12, carbs: 33 },
  pizza: { calories: 266, protein: 11, fat: 10, carbs: 33 },
  fries: { calories: 312, protein: 3.4, fat: 15, carbs: 41 },
  sandwich: { calories: 250, protein: 12, fat: 10, carbs: 30 },

  // 🥜 Snacks
  chips: { calories: 536, protein: 7, fat: 35, carbs: 53 },
  biscuits: { calories: 480, protein: 6, fat: 20, carbs: 70 },
  popcorn: { calories: 375, protein: 12, fat: 4, carbs: 78 },

  // 🥤 Drinks
  tea: { calories: 40, protein: 1, fat: 1, carbs: 6 },
  coffee: { calories: 2, protein: 0.3, fat: 0, carbs: 0 },
  juice: { calories: 45, protein: 0.5, fat: 0, carbs: 11 },
  coke: { calories: 140, protein: 0, fat: 0, carbs: 39 },

  // 🥗 Healthy foods
  salad: { calories: 33, protein: 2, fat: 0.2, carbs: 7 },
  oats: { calories: 389, protein: 17, fat: 7, carbs: 66 },
  almonds: { calories: 579, protein: 21, fat: 50, carbs: 22 }
};
function getNutrition() {

  const food = document.getElementById("foodInput").value.toLowerCase();
  const result = document.getElementById("result");

  if (!food) {
    alert("Please enter food name");
    return;
  }

  if (foodDB[food]) {

    const item = foodDB[food];

    result.innerHTML = `
      <h2>${food}</h2>
      <p>Calories: ${item.calories}</p>
      <p>Protein: ${item.protein} g</p>
      <p>Fat: ${item.fat} g</p>
      <p>Carbs: ${item.carbs} g</p>
    `;

  } else {

    result.innerHTML = `
      <p style="color:red;">Food not found</p>
      <p>Try: banana, egg, rice, apple, chicken</p>
    `;
  }
}