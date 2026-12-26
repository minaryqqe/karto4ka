const searchInput = document.querySelector('.search-input');
const cards = document.querySelectorAll('.card');

searchInput.oninput = () => {
    const query = searchInput.value.toLowerCase().trim();

    cards.forEach((card) => {
        const title = card.textContent.toLowerCase();

        if (title.includes(query)) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
};
