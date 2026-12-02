const Pantry = require('../models/pantry.js');
const axios = require('axios');
module.exports.foodSuggestion = (req, res) => {
  res.render('./Home/foodsuggestions.ejs', {
    currUser: req.user,
  });
};

module.exports.availableFood = async (req, res) => {
  let recipes = {};
  try {
    const pantryItems = await Pantry.find({
      user: req.user,
    });

    // 2. Extract food names
    const ingredients = pantryItems.map((item) => item.foodName);

    if (ingredients.length === 0) {
      return res.json({
        message: 'Your pantry is empty. Add some ingredients first.',
      });
    }

    const response = await axios.get('https://api.spoonacular.com/recipes/findByIngredients', {
      params: {
        ingredients: ingredients.join(','),
        number: 2,
      },
      headers: {
        'x-api-key': process.env.SPOONACULAR_API,
      },
    });

    recipes = response.data;
    console.log('missed Ingredients   :  ', recipes[0].title);
    console.log('missed Ingredients   :  ', recipes[0].missedIngredients);
    console.log('Used Ingredients   :  ', recipes[0].usedIngredients);
    console.log('unused Ingredients   :  ', recipes[0].unusedIngredients);
  } catch (error) {
    console.log('Status:', error.response?.status);
    console.log('Error:', error.response?.data || error.message);

    res.status(error.response?.status || 500).json({
      message: 'Unable to fetch recipes',
    });
  }
  res.json({
    message: 'Here are some recipes for you!',
    recipes,
  });
};

module.exports.searchRecipe = async (req, res) => {
  const { message } = req.body;

  if (!message || !message.trim()) {
    return res.status(400).json({
      message: 'Please enter something.',
    });
  }

  let recipes = [];

  // Identify pantry-related queries
  const pantryQuery = message.toLowerCase().includes('pantry');

  try {
    if (pantryQuery) {
      // Fetch ingredients from logged-in user's pantry
      const pantryItems = await Pantry.find({
        user: req.user._id,
      });

      const ingredients = pantryItems.map((item) => item.foodName);

      if (ingredients.length === 0) {
        return res.json({
          message: 'Your pantry is empty. Please add some ingredients first.',
          recipes: [],
        });
      }

      // Search recipes using pantry ingredients
      const response = await axios.get('https://api.spoonacular.com/recipes/findByIngredients', {
        params: {
          ingredients: ingredients.join(','),
          number: 5,
          apiKey: process.env.SPOONACULAR_API,
        },
      });

      recipes = response.data;
    } else {
      // Normal recipe name search
      const response = await axios.get('https://api.spoonacular.com/recipes/complexSearch', {
        params: {
          query: message,
          number: 5,
          addRecipeInformation: true,
          apiKey: process.env.SPOONACULAR_API,
        },
      });
      console.log(response.data.results);
      recipes = response.data.results;
    }

    res.json({
      message: 'Here are some recipes for you!',
      recipes,
    });
  } catch (error) {
    console.log('API ERROR STATUS:', error.response?.status);
    console.log('API ERROR DETAILS:', error.response?.data);
    console.log('API ERROR MESSAGE:', error.message);

    return res.status(error.response?.status || 500).json({
      message: error.response?.data?.message || error.message,
    });
  }
};

module.exports.healthRecipe = async (req, res) => {
  const { minProtein, maxCalories, maxCarbs, maxFat } = req.query;

  const response = await axios.get('https://api.spoonacular.com/recipes/findByNutrients', {
    params: {
      minProtein,
      maxCalories,
      maxCarbs,
      maxFat,
      number: 10,
    },
    headers: {
      'x-api-key': process.env.SPOONACULAR_API,
    },
  });
  console.log(response.data);

  res.json({
    message: 'Here are some recipes for you!',
    recipes: response.data,
  });
};

module.exports.viewRecipe = async (req, res) => {
  const { id } = req.params;

  try {
    const response = await axios.get(`https://api.spoonacular.com/recipes/${id}/information`, {
      params: {
        includeNutrition: true,
        apiKey: process.env.SPOONACULAR_API,
      },
    });

    const recipe = response.data;

    res.json({
      recipe,
    });
  } catch (error) {
    console.log('Recipe Details Error:', error.response?.data || error.message);

    res.status(error.response?.status || 500).json({
      message: 'Unable to fetch recipe information.',
    });
  }
};
