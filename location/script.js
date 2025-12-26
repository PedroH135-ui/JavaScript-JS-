let currentPageUrl = 'https://rickandmortyapi.com/api/episode';

async function loadEpisodes(url) {
    const response = await fetch(url);
    const data = await response.json();

    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = ''; // limpa a tela antes de carregar

    data.results.forEach(episode => {
        const card = document.createElement('div');
        card.className = 'cards';

        card.innerHTML = `
            <div class="character-name-bg">
                <span class="character-name">${episode.name}</span>
            </div>
            <p>Ep: ${episode.episode}</p>
            <p>Lançamento: ${episode.air_date}</p>
        `;

        mainContent.appendChild(card);
    });

    // atualiza URL das páginas
    nextPageUrl = data.info.next;
    prevPageUrl = data.info.prev;

    // controla visibilidade do botão "voltar"
    document.getElementById('back-button').style.visibility = prevPageUrl ? 'visible' : 'hidden';
}

async function loadNextPage() {
    if (nextPageUrl) {
        await loadEpisodes(nextPageUrl);
    }
}

async function loadPreviousPage() {
    if (prevPageUrl) {
        await loadEpisodes(prevPageUrl);
    }
}

let nextPageUrl = null;
let prevPageUrl = null;

window.onload = async () => {
    try {
        await loadEpisodes(currentPageUrl);
    } catch (error){
        console.log(error);
        alert('Erro ao carregar episódios');
    }

    const nextButton = document.getElementById('next-button');
    nextButton.addEventListener('click', loadNextPage);

    const backButton = document.getElementById('back-button');
    backButton.addEventListener('click', loadPreviousPage);
};

const characterImage = document.createElement("img");
characterImage.src = character.image;
characterImage.alt = character.name;
characterImage.className = "character-image";
