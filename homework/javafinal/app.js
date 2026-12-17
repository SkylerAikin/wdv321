const STORAGE_KEY = 'recipeBookRecipes';

// Added default recipes so there are some to start off with
const defaultRecipes = [
    {
        id: '1',
        name: 'Classic  Pancakes',
        image: 'default_photos/Breakfast.jpg',
        servings: 4,
        time: '20 mins',
        difficulty: 'Easy',
        ingredients: [
            { qty: 1.5, unit: 'cups', name: 'Flour' },
            { qty: 3.5, unit: 'tsp', name: 'Baking powder' },
            { qty: 1, unit: 'tbsp', name: 'Sugar' },
            { qty: 1.25, unit: 'cups', name: 'Milk' },
            { qty: 1, unit: 'each', name: 'Egg' },
            { qty: 3, unit: 'tbsp', name: 'Melted butter' }
        ],
        instructions: [
            'In a large bowl, sift together the  flour, baking powder, and tbsp sugar.',
            'Make a well in the center and pour in the milk, egg, and melted butter; mix until smooth.',
            'Heat a lightly oiled griddle over medium-high heat. Pour about 1/4 cup batter per pancake and brown on both sides.'
        ]
    },
    {
        id: '2',
        name: 'Quinoa Bowl',
        image: 'default_photos/healthyBowl.jpg',
        servings: 2,
        time: '25 mins',
        difficulty: 'Medium',
        ingredients: [
            { qty: 1, unit: 'cups', name: 'Uncooked quinoa' },
            { qty: 2, unit: 'cups', name: 'Vegetable broth' },
            { qty: 1, unit: 'cups', name: 'Cherry tomatoes, halved' },
            { qty: 0.5, unit: 'cups', name: 'Feta cheese, crumbled' },
            { qty: 2, unit: 'tbsp', name: 'Olive oil' }
        ],
        instructions: [
            'Rinse quinoa thoroughly under cold water.',
            'Bring cups of vegetable broth to a boil, add quinoa, cover, and simmer for 15 minutes.',
            'Fluff with a fork and top with cherry tomatoes,  feta cheese, and olive oil.'
        ]
    }
];

// Retrieve recipes from Local Storage
function getRecipes() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultRecipes));
        return defaultRecipes;
    }
    return JSON.parse(stored);
}

// Save recipes to Local Storage
function saveRecipes(recipes) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));
}

// rounds all of the numbers to two decimal places
function formatQty(num) {
    return Number.isInteger(num) ? num : parseFloat(num.toFixed(2));
}


let currentRecipe = null;
let currentMultiplier = 1;

function initHomePage() {
    const recipeList = document.getElementById('recipe-list');
    if (!recipeList) return;

    const recipes = getRecipes();
    renderRecipeSidebar(recipes);

    if (recipes.length > 0) {
        selectRecipe(recipes[0].id);
    } else {
        document.getElementById('recipe-display').innerHTML = '<p>No recipes found. Click "+ Add Recipe" to create one!</p>';
    }
}

function renderRecipeSidebar(recipes) {
    const list = document.getElementById('recipe-list');
    list.innerHTML = recipes.map( r => `
        <div class="recipe-card-item ${currentRecipe && currentRecipe.id === r.id ? 'selected' : ''}"
             onclick="selectRecipe('${r.id}')">
            <img src="${r.image}" alt="${r.name}">
            <div class="recipe-card-info">
                <h4>${r.name}</h4>
                <span>⏱ ${r.time} • ${r.difficulty}</span>
            </div>
        </div>
    `).join('');
}

function selectRecipe(id) {
    const recipes = getRecipes();
    currentRecipe = recipes.find(r => r.id === id);
    currentMultiplier = 1; // Reset to default serving sizes incase you switch recipes
    renderRecipeSidebar(recipes);
    renderRecipeDetail();
}

function updateMultiplier(multiplier) {
    currentMultiplier = multiplier;
    renderRecipeDetail(true);
}

function updateCustomServings(newServings) {
    const val = parseFloat(newServings);
    if (val > 0 && currentRecipe) {
        currentMultiplier = val / currentRecipe.servings;
        renderRecipeDetail(true);
    }
}

function renderRecipeDetail(preserveState = false) {
    if (!currentRecipe) return;

    // Preserve accordion open/closed states if just changing servings
    const ingWasOpen = preserveState ? document.getElementById('ing-content')?.classList.contains('open') : false;
    const instWasOpen = preserveState ? document.getElementById('inst-content')?.classList.contains('open') : false;

    const scaledServings = formatQty(currentRecipe.servings * currentMultiplier);
    const display = document.getElementById('recipe-display');

    display.innerHTML = `
        <!-- Area 1: Recipe Heading -->
        <div class="recipe-header">
            <img src="${currentRecipe.image}" alt="${currentRecipe.name}" class="recipe-hero-img">
            <div>
                <div class="recipe-title-row">
                    <h2>${currentRecipe.name}</h2>
                    <a href="input.html?edit=${currentRecipe.id}" class="btn btn-outline">✏️ Edit</a>
                </div>

                <div class="recipe-meta">
                    <span class="badge">🍽 Servings: ${scaledServings}</span>
                    <span class="badge">⏱ Time: ${currentRecipe.time}</span>
                    <span class="badge">📊 Difficulty: ${currentRecipe.difficulty}</span>
                </div>

                <!-- User-Friendly Serving Controls -->
                <div class="servings-control">
                    <label>Adjust Quantity / Servings:</label>
                    <div class="serving-buttons">
                        <button class="scale-btn ${currentMultiplier === 0.5 ? 'active' : ''}" onclick="updateMultiplier(0.5)">Half (0.5x)</button>
                        <button class="scale-btn ${currentMultiplier === 1 ? 'active' : ''}" onclick="updateMultiplier(1)">Normal (1x)</button>
                        <button class="scale-btn ${currentMultiplier === 2 ? 'active' : ''}" onclick="updateMultiplier(2)">Double (2x)</button>
                        <input type="number" class="custom-servings-input" min="1" max="100"
                               value="${scaledServings}" onchange="updateCustomServings(this.value)" title="Custom Servings">
                    </div>
                </div>
            </div>
        </div>

        <!-- Area 2: Collapsible Ingredients List -->
        <div class="accordion-section">
            <button class="accordion-header" onclick="toggleSection('ing-content', 'ing-icon')">
                <span>🥗 Ingredients (${currentRecipe.ingredients.length})</span>
                <span id="ing-icon">${ingWasOpen ? '▲ Close' : '▼ Show'}</span>
            </button>
            <div id="ing-content" class="accordion-content ${ingWasOpen ? 'open' : ''}">
                <ul class="ingredient-list">
                    ${currentRecipe.ingredients.map(ing => {
                        const scaledQty = formatQty(ing.qty * currentMultiplier);
                        return `<li><span class="qty-highlight">${scaledQty} ${ing.unit}</span> ${ing.name}</li>`;
                    }).join('')}
                </ul>
            </div>
        </div>

        <!-- Area 3: Collapsible Instructions List -->
        <div class="accordion-section">
            <button class="accordion-header" onclick="toggleSection('inst-content', 'inst-icon')">
                <span>📝 Instructions (${currentRecipe.instructions.length} Steps)</span>
                <span id="inst-icon">${instWasOpen ? '▲ Close' : '▼ Show'}</span>
            </button>
            <div id="inst-content" class="accordion-content ${instWasOpen ? 'open' : ''}">
                <ol class="instruction-list">
                    ${currentRecipe.instructions.map(step => `<li>${step}</li>`).join('')}
                </ol>
            </div>
        </div>
    `;
}

function toggleSection(contentId, iconId) {
    const content = document.getElementById(contentId);
    const icon = document.getElementById(iconId);
    content.classList.toggle('open');
    icon.textContent = content.classList.contains('open') ? '▲ Close' : '▼ Show';
}


function initInputPage() {
    const form = document.getElementById('recipe-form');
    if (!form) return;

    document.getElementById('add-ingredient-btn').addEventListener('click', () => addIngredientRow());
    document.getElementById('add-instruction-btn').addEventListener('click', () => addInstructionRow());

    // Check if editing an existing recipe via URL parameter (?edit=101)
    const params = new URLSearchParams(window.location.search);
    const editId = params.get('edit');

    if (editId) {
        const recipe = getRecipes().find(r => r.id === editId);
        if (recipe) {
            document.getElementById('form-title').textContent = 'Edit Recipe';
            document.getElementById('edit-recipe-id').value = recipe.id;
            document.getElementById('recipe-name').value = recipe.name;
            document.getElementById('recipe-image').value = recipe.image;
            document.getElementById('recipe-difficulty').value = recipe.difficulty;
            document.getElementById('recipe-servings').value = recipe.servings;
            document.getElementById('recipe-time').value = recipe.time;

            recipe.ingredients.forEach(ing => addIngredientRow(ing.qty, ing.unit, ing.name));
            recipe.instructions.forEach(step => addInstructionRow(step));
        }
    } else {
        // Default empty rows for a new recipe
        addIngredientRow();
        addInstructionRow();
    }

    form.addEventListener('submit', handleFormSubmit);
}

function addIngredientRow(qty = '', unit = '', name = '') {
    const container = document.getElementById('ingredients-inputs');
    const row = document.createElement('div');
    row.className = 'dynamic-row';
    row.innerHTML = `
        <input type="number" step="any" min="0.01" class="ing-qty" placeholder="Qty (e.g. 1.5)" value="${qty}" required style="flex:1;">
        <select class="ing-unit" required style="flex:1;">
            <option value="cups" ${unit === 'cups' ? 'selected' : ''}>cups</option>
            <option value="tsp" ${unit === 'tsp' ? 'selected' : ''}>tsp</option>
            <option value="tsp" ${unit === 'tbsp' ? 'selected' : ''}>tsp</option>
            <option value="each" ${unit === 'each' ? 'selected' : ''}>each</option>
        </select>
        <input type="text" class="ing-name" placeholder="Ingredient Name *" value="${name}" required style="flex:2;">
        <button type="button" class="btn btn-danger" onclick="this.parentElement.remove()">✕</button>
    `;
    container.appendChild(row);
}

function addInstructionRow(text = '') {
    const container = document.getElementById('instructions-inputs');
    const row = document.createElement('div');
    row.className = 'dynamic-row';
    row.innerHTML = `
        <input type="text" class="inst-text" placeholder="Enter Instructions Here *" value="${text}" required style="flex:1;">
        <button type="button" class="btn btn-danger" onclick="this.parentElement.remove()">✕</button>
    `;
    container.appendChild(row);
}

function handleFormSubmit(e) {
    e.preventDefault();
    const errorEl = document.getElementById('form-error');
    errorEl.textContent = '';

    const name = document.getElementById('recipe-name').value.trim();
    const image = document.getElementById('recipe-image').value;
    const difficulty = document.getElementById('recipe-difficulty').value;
    const servings = parseInt(document.getElementById('recipe-servings').value, 10);
    const time = document.getElementById('recipe-time').value.trim();

    if (!name || !image || !servings || servings <= 0 || !time) {
        errorEl.textContent = 'Please fill out all required heading fields properly.';
        return;
    }

    // Gather Ingredients
    const ingRows = document.querySelectorAll('#ingredients-inputs .dynamic-row');
    const ingredients = new Array();
    for (let row of ingRows) {
        const qty = parseFloat(row.querySelector('.ing-qty').value);
        const unit = row.querySelector('.ing-unit').value.trim();
        const ingName = row.querySelector('.ing-name').value.trim();
        if (!qty || qty <= 0 || !ingName) {
            errorEl.textContent = 'Every ingredient must have a valid positive quantity and a name.';
            return;
        }
        ingredients.push({ qty, unit, name: ingName });
    }

    // Gather Instructions
    const instRows = document.querySelectorAll('#instructions-inputs .dynamic-row');
    const instructions = new Array();
    for (let row of instRows) {
        const stepText = row.querySelector('.inst-text').value.trim();
        if (!stepText) {
            errorEl.textContent = 'Instruction steps cannot be empty.';
            return;
        }
        instructions.push(stepText);
    }

    if (ingredients.length === 0 || instructions.length === 0) {
        errorEl.textContent = 'Please add at least one ingredient and one instruction step.';
        return;
    }

    // Construct JavaScript Object
    const editId = document.getElementById('edit-recipe-id').value;
    const recipeObj = {
        id: editId || Date.now().toString(),
        name,
        image,
        servings,
        time,
        difficulty,
        ingredients,
        instructions
    };

    const recipes = getRecipes();
    if (editId) {
        const index = recipes.findIndex(r => r.id === editId);
        if (index !== -1) recipes[index] = recipeObj;
    } else {
        recipes.push(recipeObj);
    }

    saveRecipes(recipes);
    window.location.href = 'index.html';
}
    // Initialize the appropriate page on load
document.addEventListener('DOMContentLoaded', () => {
    initHomePage();
    initInputPage();
});
