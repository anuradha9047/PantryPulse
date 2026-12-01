//food suggestion

const chatForm = document.getElementById('foodChatForm');
const chatInput = document.getElementById('foodMessage');
const chatBody = document.getElementById('chatBody');
const sendBtn = document.getElementById('sendBtn');

// Create chat message
function addMessage(message, sender) {
  const messageDiv = document.createElement('div');

  messageDiv.className =
    sender === 'user' ? 'd-flex justify-content-end gap-2 mb-4' : 'd-flex gap-2 mb-4';

  const bubble = document.createElement('div');

  bubble.className = sender === 'user' ? 'message-bubble user-bubble' : 'message-bubble ai-bubble';

  const name = document.createElement('small');

  name.className = 'fw-semibold';
  name.textContent = sender === 'user' ? 'You' : 'PantryPulse Assistant';

  const paragraph = document.createElement('p');

  paragraph.className = 'mb-0 mt-2';
  paragraph.textContent = message;

  bubble.append(name, paragraph);

  const avatar = document.createElement('div');

  avatar.className = sender === 'user' ? 'message-avatar user-avatar' : 'message-avatar';

  const icon = document.createElement('i');

  icon.className = sender === 'user' ? 'fa-solid fa-user' : 'fa-solid fa-robot';

  avatar.appendChild(icon);

  if (sender === 'user') {
    messageDiv.append(bubble, avatar);
  } else {
    messageDiv.append(avatar, bubble);
  }

  chatBody.appendChild(messageDiv);

  chatBody.scrollTop = chatBody.scrollHeight;

  return bubble;
}

// Show loading message
function showLoading() {
  const loading = addMessage('Finding delicious recipes for you...', 'bot');

  loading.id = 'loadingMessage';
}

// Display recipe cards
function displayRecipes(recipes) {
  const bubble = addMessage('Here are some recipes you might enjoy!', 'bot');

  recipes.forEach((recipe) => {
    const card = document.createElement('div');

    card.className = 'card recipe-card rounded-3 mt-3';

    const cardBody = document.createElement('div');

    cardBody.className = 'card-body';

    const title = document.createElement('h6');

    title.className = 'fw-semibold';
    title.textContent = recipe.title;

    const image = document.createElement('img');

    image.src = recipe.image;
    image.alt = recipe.title;
    image.className = 'img-fluid rounded-3 mb-3';
    image.style.maxHeight = '160px';
    image.style.width = '100%';
    image.style.objectFit = 'cover';

    const details = document.createElement('p');

    details.className = 'small text-muted';

    details.textContent =
      `${recipe.readyInMinutes || 'N/A'} minutes • ` +
      `${recipe.vegetarian ? 'Vegetarian' : 'Recipe suggestion'}`;

    const button = document.createElement('button');

    button.type = 'button';
    button.className = 'btn btn-warning btn-sm mt-2 view-recipe';
    button.dataset.recipeId = recipe.id;
    button.textContent = 'View Recipe';

    const used = document.createElement('p');
    used.className = 'small mb-1 text-success';

    // Missing ingredients / Recipe type
    const missed = document.createElement('p');
    missed.className = 'small mb-1 text-muted';
    if (recipe.usedIngredients) {
      // Pantry recipe
      used.textContent = 'Available: ' + recipe.usedIngredients.map((item) => item.name).join(', ');
      missed.textContent =
        'Missing: ' + (recipe.missedIngredients || []).map((item) => item.name).join(', ');
      cardBody.append(title, image, details, used, missed, button);
    } else {
      // Normal or health recipe
      cardBody.append(title, image, details, button);
    }

    card.appendChild(cardBody);

    bubble.appendChild(card);
  });

  chatBody.scrollTop = chatBody.scrollHeight;
}

// Send message to backend

async function sendMessage(message, action = 'search') {
  if (!message.trim()) return;

  // Display user message
  addMessage(message, 'user');

  chatInput.value = '';

  showLoading();

  sendBtn.disabled = true;

  try {
    let url;
    let options = {};

    // Pantry recipes
    if (action === 'pantry') {
      url = '/pantry/foodsuggestions/data';
    }

    // Health-related recipes
    else if (action === 'health') {
      let params = new URLSearchParams();

      if (message.toLowerCase().includes('protein')) {
        params.set('minProtein', 20);
      }

      if (message.toLowerCase().includes('calorie')) {
        params.set('maxCalories', 400);
      }

      if (message.toLowerCase().includes('breakfast')) {
        params.set('maxCalories', 450);
        params.set('minProtein', 10);
      }

      url = `/pantry/foodsuggestions/health?${params.toString()}`;
    }

    // Normal recipe search
    else {
      url = '/pantry/foodsuggestions/chat';

      options = {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          message: message,
        }),
      };
    }

    // const response = await fetch(url, options);

    // const data = await response.json();
    // temperory
    const response = await fetch(url, options);

    console.log('Requested URL:', url);
    console.log('Status Code:', response.status);
    console.log('Content Type:', response.headers.get('content-type'));

    const result = await response.text();

    console.log('Server Response:', result);

    let data;

    try {
      data = JSON.parse(result);
    } catch (error) {
      throw new Error(
        'Server returned HTML instead of JSON. Check the requested URL and backend route.',
      );
    }

    if (!response.ok) {
      throw new Error(data.message || 'Unable to fetch recipes.');
    }
    // temperory
    if (!response.ok) {
      throw new Error(data.message || 'Unable to fetch recipes.');
    }

    document.getElementById('loadingMessage')?.parentElement.remove();

    if (data.recipes && data.recipes.length > 0) {
      displayRecipes(data.recipes);
    } else {
      addMessage(data.message || 'No matching recipes found.', 'bot');
    }
  } catch (error) {
    document.getElementById('loadingMessage')?.parentElement.remove();

    addMessage(error.message, 'bot');

    console.error('Chat Error:', error);
  } finally {
    sendBtn.disabled = false;
  }
}

// Form submission
chatForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const message = chatInput.value.trim();

  sendMessage(message);
});

// Quick suggestion buttons
document.querySelectorAll('.quick-suggestion').forEach((button) => {
  button.addEventListener('click', function () {
    const message = this.dataset.message;

    const action = this.dataset.action;

    sendMessage(message, action);
  });
});

// Bootstrap modal instance
const recipeModalElement = document.getElementById('recipeModal');

const recipeModal = new bootstrap.Modal(recipeModalElement);

const recipeModalBody = document.getElementById('recipeModalBody');

const recipeTitle = document.getElementById('recipeTitle');

// Handle View Recipe button clicks
chatBody.addEventListener('click', async function (e) {
  const button = e.target.closest('.view-recipe');

  if (!button) return;

  const recipeId = button.dataset.recipeId;

  // Open modal
  recipeModal.show();

  // Show loading
  recipeTitle.textContent = 'Recipe Details';

  recipeModalBody.innerHTML = `
    <div class="text-center py-5">
      <div class="spinner-border text-warning"></div>
      <p class="mt-2">Loading recipe details...</p>
    </div>
  `;

  try {
    // Fetch complete recipe information
    const response = await fetch(`/pantry/foodsuggestions/recipe/${recipeId}`, {
      headers: {
        Accept: 'application/json',
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'Unable to load recipe.');
    }

    displayRecipeDetails(data.recipe);
  } catch (error) {
    console.error(error);

    recipeModalBody.textContent = error.message || 'Something went wrong while loading the recipe.';
  }
});

function displayRecipeDetails(recipe) {
  recipeTitle.textContent = recipe.title;

  recipeModalBody.innerHTML = '';

  // Recipe Image
  const image = document.createElement('img');

  image.src = recipe.image;

  image.alt = recipe.title;

  image.className = 'img-fluid rounded-3 mb-3';

  image.style.width = '100%';

  image.style.maxHeight = '260px';

  image.style.objectFit = 'cover';

  recipeModalBody.appendChild(image);

  // Cooking Information
  const info = document.createElement('div');

  info.className = 'd-flex flex-wrap gap-3 mb-4 small';

  info.innerHTML = `
    <span>
      <i class="fa-regular fa-clock"></i>
      ${recipe.readyInMinutes || 'N/A'} minutes
    </span>

    <span>
      <i class="fa-solid fa-utensils"></i>
      ${recipe.servings || 'N/A'} servings
    </span>

    <span>
      <i class="fa-solid fa-leaf"></i>
      ${recipe.vegetarian ? 'Vegetarian' : 'Non-vegetarian / Other'}
    </span>
  `;

  recipeModalBody.appendChild(info);

  // Ingredients Heading
  const ingredientHeading = document.createElement('h6');

  ingredientHeading.className = 'fw-semibold mt-3';

  ingredientHeading.textContent = 'Ingredients';

  recipeModalBody.appendChild(ingredientHeading);

  // Ingredients List
  const ingredientList = document.createElement('ul');

  ingredientList.className = 'ps-3';

  (recipe.extendedIngredients || []).forEach((item) => {
    const li = document.createElement('li');

    li.className = 'mb-2';

    li.textContent = item.original || item.name;

    ingredientList.appendChild(li);
  });

  recipeModalBody.appendChild(ingredientList);

  // Instructions Heading
  const instructionHeading = document.createElement('h6');

  instructionHeading.className = 'fw-semibold mt-4';

  instructionHeading.textContent = 'Preparation Process';

  recipeModalBody.appendChild(instructionHeading);

  // Instructions
  const instructions = recipe.analyzedInstructions || [];

  if (instructions.length > 0) {
    instructions.forEach((section) => {
      if (section.name) {
        const sectionHeading = document.createElement('h6');

        sectionHeading.textContent = section.name;

        recipeModalBody.appendChild(sectionHeading);
      }

      const steps = document.createElement('ol');

      steps.className = 'ps-3';

      section.steps.forEach((step) => {
        const li = document.createElement('li');

        li.className = 'mb-2';

        li.textContent = step.step;

        steps.appendChild(li);
      });

      recipeModalBody.appendChild(steps);
    });
  } else if (recipe.instructions) {
    const instructionsText = document.createElement('p');

    instructionsText.textContent = recipe.instructions.replace(/<[^>]*>/g, ' ').trim();

    recipeModalBody.appendChild(instructionsText);
  } else {
    const noInstructions = document.createElement('p');

    noInstructions.className = 'text-muted';

    noInstructions.textContent = 'Preparation instructions are not available for this recipe.';

    recipeModalBody.appendChild(noInstructions);
  }

  // Nutrition Information
  if (recipe.nutrition?.nutrients) {
    const nutritionHeading = document.createElement('h6');

    nutritionHeading.className = 'fw-semibold mt-4';

    nutritionHeading.textContent = 'Nutritional Information';

    recipeModalBody.appendChild(nutritionHeading);

    const nutritionList = document.createElement('div');

    nutritionList.className = 'd-flex flex-wrap gap-2';

    const importantNutrients = ['Calories', 'Protein', 'Carbohydrates', 'Fat'];

    importantNutrients.forEach((name) => {
      const nutrient = recipe.nutrition.nutrients.find((item) => item.name === name);

      if (nutrient) {
        const badge = document.createElement('span');

        badge.className = 'badge bg-light text-dark p-2';

        badge.textContent = `${nutrient.name}: ${nutrient.amount} ${nutrient.unit}`;

        nutritionList.appendChild(badge);
      }
    });

    recipeModalBody.appendChild(nutritionList);
  }
}
