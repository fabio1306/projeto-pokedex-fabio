// Configurações da API
const POKE_API_URL = 'https://pokeapi.co/api/v2/pokemon/';
let currentPokemonId = 1;
let maxPokemonId = 1010; // Número aproximado de Pokémon disponíveis

// Elementos DOM
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const randomBtn = document.getElementById('random-btn');
const prevBtn = document.getElementById('prev-pokemon');
const nextBtn = document.getElementById('next-pokemon');
const audioBtn = document.getElementById('audio-btn');

const pokemonImage = document.getElementById('pokemon-image');
const pokemonName = document.getElementById('pokemon-name');
const pokemonId = document.getElementById('pokemon-id');
const pokemonTypes = document.getElementById('pokemon-types');
const pokemonStats = document.getElementById('pokemon-stats');
const pokemonHeight = document.getElementById('pokemon-height');
const pokemonWeight = document.getElementById('pokemon-weight');
const pokemonAbilities = document.getElementById('pokemon-abilities');

const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');

// Mapeamento de tipos para cores
const typeColors = {
    normal: '#A8A878',
    fire: '#F08030',
    water: '#6890F0',
    electric: '#F8D030',
    grass: '#78C850',
    ice: '#98D8D8',
    fighting: '#C03028',
    poison: '#A040A0',
    ground: '#E0C068',
    flying: '#A890F0',
    psychic: '#F85888',
    bug: '#A8B820',
    rock: '#B8A038',
    ghost: '#705898',
    dragon: '#7038F8',
    dark: '#705848',
    steel: '#B8B8D0',
    fairy: '#EE99AC'
};

// Função para buscar dados do Pokémon
async function fetchPokemonData(identifier) {
    try {
        showLoading();
        hideError();
        
        const response = await fetch(`${POKE_API_URL}${identifier}`);
        
        if (!response.ok) {
            throw new Error('Pokémon não encontrado');
        }
        
        const data = await response.json();
        displayPokemonData(data);
        
    } catch (error) {
        showError();
        console.error('Erro ao buscar dados do Pokémon:', error);
    }
}

// Função para exibir dados do Pokémon
function displayPokemonData(data) {
    // Atualizar ID atual
    currentPokemonId = data.id;
    
    // Exibir imagem
    pokemonImage.src = data.sprites.other['official-artwork'].front_default || 
                       data.sprites.front_default;
    pokemonImage.style.display = 'block';
    
    // Exibir nome e ID
    pokemonName.textContent = data.name;
    pokemonId.textContent = data.id.toString().padStart(3, '0');
    
    // Exibir tipos
    displayPokemonTypes(data.types);
    
    // Exibir estatísticas
    displayPokemonStats(data.stats);
    
    // Exibir detalhes
    pokemonHeight.textContent = `${(data.height / 10).toFixed(1)} m`;
    pokemonWeight.textContent = `${(data.weight / 10).toFixed(1)} kg`;
    pokemonAbilities.textContent = data.abilities
        .map(ability => ability.ability.name)
        .join(', ');
    
    hideLoading();
}

// Função para exibir tipos do Pokémon
function displayPokemonTypes(types) {
    pokemonTypes.innerHTML = '';
    
    types.forEach(type => {
        const typeName = type.type.name;
        const typeBadge = document.createElement('span');
        typeBadge.className = 'type-badge';
        typeBadge.textContent = typeName;
        typeBadge.style.backgroundColor = typeColors[typeName] || '#777';
        
        pokemonTypes.appendChild(typeBadge);
    });
}

// Função para exibir estatísticas do Pokémon
function displayPokemonStats(stats) {
    pokemonStats.innerHTML = '';
    
    // Adicionar título
    const statsTitle = document.createElement('h3');
    statsTitle.textContent = 'Estatísticas';
    pokemonStats.appendChild(statsTitle);
    
    stats.forEach(stat => {
        const statItem = document.createElement('div');
        statItem.className = 'stat-item';
        
        const statName = document.createElement('span');
        statName.className = 'stat-name';
        statName.textContent = stat.stat.name.replace('-', ' ');
        
        const statValue = document.createElement('span');
        statValue.className = 'stat-value';
        statValue.textContent = stat.base_stat;
        
        const statBar = document.createElement('div');
        statBar.className = 'stat-bar';
        
        const statBarFill = document.createElement('div');
        statBarFill.className = 'stat-bar-fill';
        statBarFill.style.width = `${(stat.base_stat / 255) * 100}%`;
        
        statBar.appendChild(statBarFill);
        
        statItem.appendChild(statName);
        statItem.appendChild(statValue);
        statItem.appendChild(statBar);
        
        pokemonStats.appendChild(statItem);
    });
}

// Funções de controle de UI
function showLoading() {
    loading.style.display = 'block';
    pokemonImage.style.display = 'none';
    hideError();
}

function hideLoading() {
    loading.style.display = 'none';
}

function showError() {
    errorMessage.style.display = 'block';
    pokemonImage.style.display = 'none';
    hideLoading();
}

function hideError() {
    errorMessage.style.display = 'none';
}

// Navegação entre Pokémon
function nextPokemon() {
    if (currentPokemonId < maxPokemonId) {
        fetchPokemonData(currentPokemonId + 1);
    } else {
        fetchPokemonData(1); // Volta para o primeiro
    }
}

function prevPokemon() {
    if (currentPokemonId > 1) {
        fetchPokemonData(currentPokemonId - 1);
    } else {
        fetchPokemonData(maxPokemonId); // Vai para o último
    }
}

function randomPokemon() {
    const randomId = Math.floor(Math.random() * maxPokemonId) + 1;
    fetchPokemonData(randomId);
}

// Buscar Pokémon por nome ou ID
function searchPokemon() {
    const query = searchInput.value.trim().toLowerCase();
    
    if (query) {
        fetchPokemonData(query);
        searchInput.value = '';
    }
}

// Event Listeners
searchBtn.addEventListener('click', searchPokemon);
randomBtn.addEventListener('click', randomPokemon);
prevBtn.addEventListener('click', prevPokemon);
nextBtn.addEventListener('click', nextPokemon);

searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchPokemon();
    }
});

// Inicializar com o primeiro Pokémon
document.addEventListener('DOMContentLoaded', () => {
    fetchPokemonData(currentPokemonId);
});