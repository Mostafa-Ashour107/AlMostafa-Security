// State Management
const state = {
    currentJoke: null,
    jokeCount: 0,
    favorites: [],
    currentFilter: 'any',
    currentAPI: 'official',
};

// DOM Elements
const jokeText = document.getElementById('jokeText');
const jokeCategory = document.getElementById('jokeCategory');
const jokeContent = document.getElementById('jokeContent');
const newJokeBtn = document.getElementById('newJokeBtn');
const favoriteBtn = document.getElementById('favoriteBtn');
const copyBtn = document.getElementById('copyBtn');
const shareBtn = document.getElementById('shareBtn');
const spinner = document.getElementById('spinner');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const jokeCountEl = document.getElementById('jokeCount');
const favCountEl = document.getElementById('favCount');
const toggleFavoritesBtn = document.getElementById('toggleFavorites');
const favoritesList = document.getElementById('favoritesList');
const emptyFavorites = document.getElementById('emptyFavorites');

// Load data from localStorage
function loadData() {
    const saved = localStorage.getItem('jokeAppData');
    if (saved) {
        const data = JSON.parse(saved);
        state.jokeCount = data.jokeCount || 0;
        state.favorites = data.favorites || [];
        state.currentFilter = data.currentFilter || 'any';
        state.currentAPI = data.currentAPI || 'official';
    }
    updateStats();
    updateFavoritesList();
}

// Save data to localStorage
function saveData() {
    localStorage.setItem('jokeAppData', JSON.stringify({
        jokeCount: state.jokeCount,
        favorites: state.favorites,
        currentFilter: state.currentFilter,
        currentAPI: state.currentAPI,
    }));
}

// API Configurations
const apiConfigs = {
    official: {
        name: 'Official Joke API',
        url: 'https://official-joke-api.appspot.com/jokes/{type}/random',
        types: ['general', 'knock-knock', 'programming'],
        parse: (data) => {
            if (Array.isArray(data)) {
                return {
                    text: data[0].setup + ' ' + data[0].delivery,
                    type: data[0].type,
                    category: data[0].type.replace('-', ' ')
                };
            }
            return {
                text: data.setup + ' ' + data.delivery,
                type: data.type,
                category: data.type.replace('-', ' ')
            };
        }
    },
    dad: {
        name: 'Dad Jokes API',
        url: 'https://api.api-ninjas.com/v1/dadjokes?limit=1',
        types: ['any'],
        parse: (data) => ({
            text: data[0].joke,
            type: 'dad-joke',
            category: 'Dad Joke'
        })
    },
    icanhazdadjoke: {
        name: 'I Can Has Dad Joke',
        url: 'https://icanhazdadjoke.com/slack',
        types: ['any'],
        parse: (data) => ({
            text: data.attachments[0].text || data.attachments[0].fallback,
            type: 'random',
            category: 'Random'
        })
    },
    quotes: {
        name: 'Quotes API',
        url: 'https://api.quotable.io/random',
        types: ['any'],
        parse: (data) => ({
            text: `"${data.content}" - ${data.author}`,
            type: 'quote',
            category: 'Quote'
        })
    }
};

// Fetch joke from API
async function fetchJoke() {
    try {
        showSpinner(true);
        const config = apiConfigs[state.currentAPI];
        let url = config.url;

        // Handle type parameter
        if (state.currentFilter !== 'any' && config.types.includes(state.currentFilter)) {
            url = url.replace('{type}', state.currentFilter);
        } else if (config.types.includes('any')) {
            // API supports 'any' type
            if (url.includes('{type}')) {
                url = url.replace('{type}', 'general');
            }
        } else {
            // Use first available type
            url = url.replace('{type}', config.types[0]);
        }

        // Make API call with CORS and headers
        const headers = {};
        
        // Add API key for api-ninjas if needed
        if (state.currentAPI === 'dad') {
            headers['X-Api-Key'] = 'demokey'; // Demo key, replace with your own
        }

        let response;
        
        // Handle different API endpoints
        if (state.currentAPI === 'icanhazdadjoke') {
            response = await fetch(url);
        } else if (state.currentAPI === 'dad') {
            response = await fetch(url, { headers });
        } else {
            response = await fetch(url);
        }

        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }

        const data = await response.json();
        const parsedJoke = config.parse(data);

        state.currentJoke = parsedJoke;
        state.jokeCount++;
        saveData();
        displayJoke(parsedJoke);
        updateStats();
        showSpinner(false);
    } catch (error) {
        console.error('Error fetching joke:', error);
        jokeText.textContent = 'Oops! Failed to load a joke. Please try again.';
        jokeCategory.textContent = 'Error';
        showSpinner(false);
        showToast('Failed to load joke. Check your connection.');
    }
}

// Display joke
function displayJoke(joke) {
    jokeText.textContent = joke.text;
    jokeCategory.textContent = joke.category || 'General';
    
    // Update favorite button state
    updateFavoriteButtonState();
}

// Toggle favorite
function toggleFavorite() {
    if (!state.currentJoke) return;

    const isFavorited = state.favorites.some(fav => fav.text === state.currentJoke.text);

    if (isFavorited) {
        state.favorites = state.favorites.filter(fav => fav.text !== state.currentJoke.text);
        showToast('Removed from favorites');
    } else {
        state.favorites.push(state.currentJoke);
        showToast('Added to favorites ❤️');
    }

    saveData();
    updateStats();
    updateFavoriteButtonState();
    updateFavoritesList();
}

// Update favorite button state
function updateFavoriteButtonState() {
    if (!state.currentJoke) {
        favoriteBtn.classList.remove('active');
        return;
    }

    const isFavorited = state.favorites.some(fav => fav.text === state.currentJoke.text);
    if (isFavorited) {
        favoriteBtn.classList.add('active');
        favoriteBtn.innerHTML = '<i class="fas fa-heart"></i> Remove from Favorites';
    } else {
        favoriteBtn.classList.remove('active');
        favoriteBtn.innerHTML = '<i class="fas fa-heart"></i> Add to Favorites';
    }
}

// Update favorites list
function updateFavoritesList() {
    if (state.favorites.length === 0) {
        favoritesList.style.display = 'none';
        emptyFavorites.style.display = 'block';
        return;
    }

    favoritesList.innerHTML = state.favorites.map((fav, index) => `
        <div class="favorite-item">
            <p class="favorite-text">${fav.text}</p>
            <button class="favorite-remove" onclick="removeFavorite(${index})" title="Remove from favorites">
                <i class="fas fa-trash"></i>
            </button>
        </div>
    `).join('');

    emptyFavorites.style.display = 'none';
}

// Remove favorite
function removeFavorite(index) {
    state.favorites.splice(index, 1);
    saveData();
    updateStats();
    updateFavoriteButtonState();
    updateFavoritesList();
    showToast('Removed from favorites');
}

// Copy joke to clipboard
function copyToClipboard() {
    if (!state.currentJoke) return;

    navigator.clipboard.writeText(state.currentJoke.text).then(() => {
        showToast('Copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy:', err);
        showToast('Failed to copy');
    });
}

// Share joke
function shareJoke() {
    if (!state.currentJoke) return;

    const text = encodeURIComponent(`Check out this joke: ${state.currentJoke.text}`);
    const platforms = {
        twitter: `https://twitter.com/intent/tweet?text=${text}`,
        facebook: `https://www.facebook.com/sharer/sharer.php?quote=${text}`,
        whatsapp: `https://wa.me/?text=${text}`,
    };

    // Check if share API is available
    if (navigator.share) {
        navigator.share({
            title: 'Check out this joke!',
            text: state.currentJoke.text,
        }).catch(err => console.log('Error sharing:', err));
    } else {
        // Fallback: show share options
        showToast('Share: WhatsApp, Twitter, or Facebook');
    }
}

// Update stats
function updateStats() {
    jokeCountEl.textContent = state.jokeCount;
    favCountEl.textContent = state.favorites.length;
}

// Show/hide spinner
function showSpinner(show) {
    if (show) {
        spinner.classList.add('active');
    } else {
        spinner.classList.remove('active');
    }
}

// Show toast notification
function showToast(message) {
    toastMessage.textContent = message;
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Filter buttons
const filterButtons = document.querySelectorAll('.filter-btn');
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.currentFilter = btn.dataset.type;
        saveData();
    });
});

// Set active filter button on load
function setActiveFilterButton() {
    filterButtons.forEach(btn => {
        if (btn.dataset.type === state.currentFilter) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// API buttons
const apiButtons = document.querySelectorAll('.api-btn');
apiButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        apiButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        state.currentAPI = btn.dataset.api;
        saveData();
        showToast(`Switched to ${apiConfigs[state.currentAPI].name}`);
    });
});

// Set active API button on load
function setActiveAPIButton() {
    apiButtons.forEach(btn => {
        if (btn.dataset.api === state.currentAPI) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

// Event Listeners
newJokeBtn.addEventListener('click', fetchJoke);
favoriteBtn.addEventListener('click', toggleFavorite);
copyBtn.addEventListener('click', copyToClipboard);
shareBtn.addEventListener('click', shareJoke);

toggleFavoritesBtn.addEventListener('click', () => {
    const isHidden = favoritesList.style.display === 'none';
    favoritesList.style.display = isHidden ? 'block' : 'none';
    emptyFavorites.style.display = state.favorites.length === 0 ? 'block' : 'none';
    
    const icon = toggleFavoritesBtn.querySelector('i');
    if (isHidden) {
        icon.classList.remove('fa-chevron-down');
        icon.classList.add('fa-chevron-up');
    } else {
        icon.classList.remove('fa-chevron-up');
        icon.classList.add('fa-chevron-down');
    }
});

// Keyboard shortcut (Space to get new joke)
document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && e.target === document.body) {
        e.preventDefault();
        fetchJoke();
    }
});

// Initialize app
function init() {
    loadData();
    setActiveFilterButton();
    setActiveAPIButton();
    updateFavoriteButtonState();
    
    // Load initial joke
    fetchJoke();
}

// Start the app
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}
