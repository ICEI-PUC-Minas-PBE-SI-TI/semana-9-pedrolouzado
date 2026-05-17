const data = {
    produtos: [
        {
            id: 1,
            nome: "iPhone 15",
            preco: 5500,
            categoria: "Celulares",
            imagem: "https://picsum.photos/200?1",
            descricao: "Smartphone Apple",
            emEstoque: true
        },

        {
            id: 2,
            nome: "Galaxy S24",
            preco: 4200,
            categoria: "Celulares",
            imagem: "https://picsum.photos/200?2",
            descricao: "Smartphone Samsung",
            emEstoque: true
        },

        {
            id: 3,
            nome: "Notebook Dell",
            preco: 3800,
            categoria: "Notebooks",
            imagem: "https://picsum.photos/200?3",
            descricao: "Notebook para estudos",
            emEstoque: true
        },

        {
            id: 4,
            nome: "Mouse Gamer",
            preco: 150,
            categoria: "Acessórios",
            imagem: "https://picsum.photos/200?4",
            descricao: "Mouse RGB",
            emEstoque: false
        },

        {
            id: 5,
            nome: "Teclado Mecânico",
            preco: 300,
            categoria: "Acessórios",
            imagem: "https://picsum.photos/200?5",
            descricao: "Teclado Gamer",
            emEstoque: true
        },

        {
            id: 6,
            nome: "Playstation 5",
            preco: 4500,
            categoria: "Games",
            imagem: "https://picsum.photos/200?6",
            descricao: "Console Sony",
            emEstoque: true
        },

        {
            id: 7,
            nome: "Xbox Series X",
            preco: 4300,
            categoria: "Games",
            imagem: "https://picsum.photos/200?7",
            descricao: "Console Microsoft",
            emEstoque: false
        },

        {
            id: 8,
            nome: "MacBook Air",
            preco: 8000,
            categoria: "Notebooks",
            imagem: "https://picsum.photos/200?8",
            descricao: "Notebook Apple",
            emEstoque: true
        }
    ]
};

const productList = document.getElementById("product-list");

const productDetails = document.getElementById("product-details");

const searchInput = document.querySelector("#search");

const categorySelect = document.querySelector("#category");

const btnRender = document.querySelector("#btnRender");

function formatPrice(preco) {
    return `R$ ${preco.toFixed(2)}`;
}

function createProductCard(produto) {

    const card = document.createElement("div");

    card.classList.add("card");

    card.setAttribute("data-id", produto.id);

    card.style.padding = "15px";

    const title = document.createElement("h3");
    title.textContent = produto.nome;

    const img = document.createElement("img");
    img.src = produto.imagem;

    const price = document.createElement("p");
    price.textContent = formatPrice(produto.preco);

    const category = document.createElement("p");
    category.textContent = produto.categoria;

    const btnDetails = document.createElement("button");
    btnDetails.textContent = "Ver detalhes";

    btnDetails.addEventListener("click", () => {
        showProductDetails(produto);
    });

    const btnHighlight = document.createElement("button");
    btnHighlight.textContent = "Destacar";

    btnHighlight.addEventListener("click", () => {
        card.classList.toggle("highlight");
    });

    card.appendChild(title);
    card.appendChild(img);
    card.appendChild(price);
    card.appendChild(category);
    card.appendChild(btnDetails);
    card.appendChild(btnHighlight);

    return card;
}

function renderProducts(produtos) {

    productList.innerHTML = "";

    produtos.forEach(produto => {

        const card = createProductCard(produto);

        productList.appendChild(card);

    });

    const allCards = document.querySelectorAll(".card");

    allCards.forEach(card => {

        console.log(card.getAttribute("data-id"));

        card.style.transition = "0.3s";

    });
}

function renderCategories() {

    const categorias = ["Todas"];

    data.produtos.forEach(produto => {

        if (!categorias.includes(produto.categoria)) {
            categorias.push(produto.categoria);
        }

    });

    categorias.forEach(cat => {

        const option = document.createElement("option");

        option.value = cat;

        option.textContent = cat;

        categorySelect.appendChild(option);

    });
}

function showProductDetails(produto) {

    productDetails.innerHTML = `
        <h2>${produto.nome}</h2>

        <p><strong>Preço:</strong> ${formatPrice(produto.preco)}</p>

        <p><strong>Categoria:</strong> ${produto.categoria}</p>

        <p><strong>Estoque:</strong> ${produto.emEstoque ? "Disponível" : "Indisponível"}</p>

        <p><strong>Descrição:</strong> ${produto.descricao}</p>
    `;
}

function filterProducts() {

    const texto = searchInput.value.toLowerCase();

    const categoria = categorySelect.value;

    return data.produtos.filter(produto => {

        const matchNome = produto.nome
            .toLowerCase()
            .includes(texto);

        const matchCategoria =
            categoria === "Todas" ||
            produto.categoria === categoria;

        return matchNome && matchCategoria;

    });
}

searchInput.addEventListener("input", () => {

    renderProducts(filterProducts());

});

categorySelect.addEventListener("change", () => {

    renderProducts(filterProducts());

});

btnRender.addEventListener("click", () => {

    renderProducts(filterProducts());

});

renderCategories();

renderProducts(data.produtos);