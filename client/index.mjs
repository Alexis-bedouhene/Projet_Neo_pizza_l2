const API_URL = "http://127.0.0.1:8000/api/pizzas/";

const list = document.getElementById("pizza-list");
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    })[c]);
}

async function loadPizzas(query = "") {
    const url = query
        ? `${API_URL}?search=${encodeURIComponent(query)}`
        : API_URL;

    try {
        const response = await fetch(url);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const pizzas = await response.json();

        if (pizzas.length === 0) {
            list.innerHTML = `<div class="col-12"><div class="alert alert-secondary rounded-3 mb-0">Aucune pizza trouvée.</div></div>`;
            return;
        }

        const html = pizzas.map(pizza => `
            <div class="col-sm-6 col-lg-4">
                <article class="card h-100 border-0 shadow-sm rounded-4 overflow-hidden">
                    <div class="ratio ratio-4x3 bg-body-secondary">
                        <img
                            src="${escapeHTML(pizza.image_url)}"
                            alt="${escapeHTML(pizza.name)}"
                            class="w-100 h-100 object-fit-cover"
                        >
                    </div>
                    <div class="card-body d-flex flex-column p-4">
                        <h2 class="card-title h5 fw-semibold mb-3">${escapeHTML(pizza.name)}</h2>
                        <a
                            href="pizza.html?id=${encodeURIComponent(pizza.id)}"
                            class="btn btn-danger btn-sm rounded-pill px-3 mt-auto align-self-start"
                        >
                            Voir détails →
                        </a>
                    </div>
                </article>
            </div>
        `).join("");

        list.innerHTML = DOMPurify.sanitize(html);
    } catch (error) {
        list.innerHTML = `<div class="col-12"><div class="alert alert-danger rounded-3 mb-0">Impossible de charger les pizzas.</div></div>`;
        console.error(error);
    }
}

form.addEventListener("submit", event => {
    event.preventDefault();
    loadPizzas(input.value.trim());
});

loadPizzas();