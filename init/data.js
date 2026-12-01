const sampleData = [
  {
    foodName: 'Tomatoes',
    foodType: 'Vegetable',
    brandName: 'Fresh Farms',
    quantity: 2,
    unit: 'Kg',
    purchaseDate: new Date('2023-06-01'),
    expiryDate: new Date('2023-06-10'),
    status: 'Available',
  },

  {
    foodName: 'Potatoes',
    foodType: 'Vegetable',
    brandName: 'Nature Fresh',
    quantity: 5,
    unit: 'Kg',
    purchaseDate: new Date('2026-09-18'),
    expiryDate: new Date('2026-10-18'),
    status: 'Low Stock',
  },

  {
    foodName: 'Onions',
    foodType: 'Vegetable',
    brandName: 'Farm Fresh',

    quantity: 3,
    unit: 'Kg',
    purchaseDate: new Date('2026-09-15'),
    expiryDate: new Date('2026-10-15'),
    status: 'Finished',
  },

  {
    foodName: 'Milk',
    foodType: 'Dairy',
    brandName: 'Amul',

    quantity: 2,
    unit: 'Liter',
    purchaseDate: new Date('2026-10-01'),
    expiryDate: new Date('2026-10-07'),
    status: 'Expired',
  },

  {
    foodName: 'Curd',
    foodType: 'Dairy',
    brandName: 'Mother Dairy',

    quantity: 4,
    unit: 'Pack',
    purchaseDate: new Date('2026-09-30'),
    expiryDate: new Date('2026-10-06'),
    status: 'Available',
  },

  {
    foodName: 'Butter',
    foodType: 'Dairy',
    brandName: 'Amul',

    quantity: 500,
    unit: 'Gram',
    purchaseDate: new Date('2026-09-25'),
    expiryDate: new Date('2026-11-25'),
    status: 'Finished',
  },

  {
    foodName: 'Apples',
    foodType: 'Fruit',
    brandName: 'Himalayan Fresh',

    quantity: 2,
    unit: 'Kg',
    purchaseDate: new Date('2026-10-28'),
    expiryDate: new Date('2026-11-12'),
    status: 'Available',
  },

  {
    foodName: 'Bananas',
    foodType: 'Fruit',
    brandName: 'Organic Valley',

    quantity: 12,
    unit: 'Piece',
    purchaseDate: new Date('2026-10-01'),
    expiryDate: new Date('2026-10-08'),
    status: 'Available',
  },

  {
    foodName: 'Oranges',
    foodType: 'Fruit',
    brandName: 'Fresh Farms',

    quantity: 3,
    unit: 'Kg',
    purchaseDate: new Date('2026-10-25'),
    expiryDate: new Date('2026-11-10'),
    status: 'Available',
  },

  {
    foodName: 'Bread',
    foodType: 'Bakery',
    brandName: 'Britannia',

    quantity: 2,
    unit: 'Pack',
    purchaseDate: new Date('2026-11-02'),
    expiryDate: new Date('2026-11-08'),
    status: 'Available',
  },

  {
    foodName: 'Eggs',
    foodType: 'Dairy',
    brandName: 'Farm Eggs',

    quantity: 12,
    unit: 'Piece',
    purchaseDate: new Date('2026-10-29'),
    expiryDate: new Date('2026-11-20'),
    status: 'Low Stock',
  },

  {
    foodName: 'Rice',
    foodType: 'Grain',
    brandName: 'India Gate',

    quantity: 10,
    unit: 'Kg',
    purchaseDate: new Date('2026-09-10'),
    expiryDate: new Date('2027-09-10'),
    status: 'Available',
  },

  {
    foodName: 'Wheat Flour',
    foodType: 'Grain',
    brandName: 'Aashirvaad',

    quantity: 5,
    unit: 'Kg',
    purchaseDate: new Date('2026-09-12'),
    expiryDate: new Date('2027-03-12'),
    status: 'Expired',
  },

  {
    foodName: 'Cooking Oil',
    foodType: 'Oil',
    brandName: 'Fortune',

    quantity: 2,
    unit: 'Liter',
    purchaseDate: new Date('2026-09-05'),
    expiryDate: new Date('2027-09-05'),
    status: 'Low Stock',
  },

  {
    foodName: 'Paneer',
    foodType: 'Dairy',
    brandName: 'Amul',

    quantity: 500,
    unit: 'Gram',
    purchaseDate: new Date('2026-10-01'),
    expiryDate: new Date('2026-10-08'),
    status: 'Available',
  },

  {
    foodName: 'Carrots',
    foodType: 'Vegetable',
    brandName: 'Organic Farms',

    quantity: 1,
    unit: 'Kg',
    purchaseDate: new Date('2026-09-29'),
    expiryDate: new Date('2026-10-09'),
    status: 'Finished',
  },

  {
    foodName: 'Spinach',
    foodType: 'Vegetable',
    brandName: 'Green Valley',

    quantity: 500,
    unit: 'Gram',
    purchaseDate: new Date('2026-10-02'),
    expiryDate: new Date('2026-11-06'),
    status: 'Available',
  },

  {
    foodName: 'Cheese',
    foodType: 'Dairy',
    brandName: 'Britannia',

    quantity: 200,
    unit: 'Gram',
    purchaseDate: new Date('2026-09-20'),
    expiryDate: new Date('2026-11-20'),
    status: 'Low Stock',
  },

  {
    foodName: 'Biscuits',
    foodType: 'Snacks',
    brandName: 'Parle',

    quantity: 5,
    unit: 'Pack',
    purchaseDate: new Date('2026-09-15'),
    expiryDate: new Date('2027-03-15'),
    status: 'Available',
  },

  {
    foodName: 'Chicken',
    foodType: 'Meat',
    brandName: 'Fresh Meat',

    quantity: 1,
    unit: 'Kg',
    purchaseDate: new Date('2026-10-02'),
    expiryDate: new Date('2026-10-05'),
    status: 'Finished',
  },
];

module.exports = { data: sampleData };
