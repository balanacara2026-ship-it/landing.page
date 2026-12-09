
const WHATSAPP = "5583999999999";

// =====================================
// INVENTÁRIO INICIAL
// =====================================

const produtos = [
    {
        id: 1,
        nome: "Camisa Premium",
        categoria: "roupas",
        descricao: "Camisa masculina moderna e elegante.",
        preco: 89.90,
        imagem: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=700"
    },
    {
        id: 2,
        nome: "Jaqueta Casual",
        categoria: "roupas",
        descricao: "Jaqueta estilosa para diversas ocasiões.",
        preco: 159.90,
        imagem: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=700"
    },
    {
        id: 3,
        nome: "Moletom Premium",
        categoria: "roupas",
        descricao: "Conforto e estilo para o seu dia.",
        preco: 119.90,
        imagem: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=700"
    },
    {
        id: 4,
        nome: "Camisa Social",
        categoria: "roupas",
        descricao: "Elegância para ocasiões especiais.",
        preco: 129.90,
        imagem: "https://images.unsplash.com/photo-1598033129183-c4f50c736f10?w=700"
    },
    {
        id: 5,
        nome: "Calça Jeans",
        categoria: "roupas",
        descricao: "Calça jeans moderna e confortável.",
        preco: 149.90,
        imagem: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=700"
    },

    // CALÇADOS
    {
        id: 6,
        nome: "Tênis Casual",
        categoria: "calcados",
        descricao: "Tênis versátil para o dia a dia.",
        preco: 189.90,
        imagem: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=700"
    },

    // RELÓGIOS
    {
        id: 7,
        nome: "Relógio Executivo",
        categoria: "relogios",
        descricao: "Design sofisticado para qualquer ocasião.",
        preco: 199.90,
        imagem: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=700"
    },
    {
        id: 8,
        nome: "Relógio Dourado",
        categoria: "relogios",
        descricao: "Elegância e personalidade no pulso.",
        preco: 249.90,
        imagem: "https://images.unsplash.com/photo-1523170335258-f5ed11844a49?w=700"
    },
    {
        id: 9,
        nome: "Relógio Esportivo",
        categoria: "relogios",
        descricao: "Visual moderno para o dia a dia.",
        preco: 179.90,
        imagem: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=700"
    },
    {
        id: 10,
        nome: "Relógio Clássico",
        categoria: "relogios",
        descricao: "Estilo clássico para todas as ocasiões.",
        preco: 219.90,
        imagem: "https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=700"
    },
    {
        id: 11,
        nome: "Relógio Prata",
        categoria: "relogios",
        descricao: "Acabamento sofisticado em prata.",
        preco: 269.90,
        imagem: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=700"
    },
    {
        id: 12,
        nome: "Relógio Minimalista",
        categoria: "relogios",
        descricao: "Design discreto e moderno.",
        preco: 189.90,
        imagem: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=700"
    }
];

// =====================================
// SINCRONIZAÇÃO COM PAINEL ADMINISTRATIVO
// =====================================

const CHAVE_PRODUTOS = "minha_loja_produtos";

try {
    const salvos = localStorage.getItem(CHAVE_PRODUTOS);

    if (salvos !== null) {
        const dados = JSON.parse(salvos);

        if (Array.isArray(dados)) {
            produtos.splice(0, produtos.length, ...dados);
        }
    } else {
        localStorage.setItem(
            CHAVE_PRODUTOS,
            JSON.stringify(produtos)
        );
    }
} catch (erro) {
    console.error("Erro ao carregar produtos:", erro);
}

// =====================================
// ELEMENTOS
// =====================================

let carrinho = [];

const listaRoupas = document.getElementById("lista-roupas");
const listaCalcados = document.getElementById("lista-calcados");
const listaRelogios = document.getElementById("lista-relogios");

// =====================================
// IDENTIFICAR CATEGORIAS
// =====================================

function normalizarTexto(texto) {
    return String(texto || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

function obterCategoria(produto) {
    const categoria = normalizarTexto(produto.categoria);
    const nome = normalizarTexto(produto.nome);

    if (
        categoria.includes("calcado") ||
        categoria.includes("sapato") ||
        categoria.includes("tenis")
    ) {
        return "calcados";
    }

    if (categoria.includes("relogio")) {
        return "relogios";
    }

    if (categoria.includes("roupa")) {
        // Corrige produtos antigos cadastrados na categoria errada.
        if (
            /tenis|sapato|sapatilha|sandalia|chinelo|bota|calcado|sneaker/.test(nome)
        ) {
            return "calcados";
        }

        return "roupas";
    }

    // Compatibilidade com cadastros antigos.
    if (
        /tenis|sapato|sapatilha|sandalia|chinelo|bota|calcado|sneaker/.test(nome)
    ) {
        return "calcados";
    }

    if (nome.includes("relogio")) {
        return "relogios";
    }

    return "roupas";
}

// =====================================
// FORMATAR PREÇO
// =====================================

function formatarPreco(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// =====================================
// MOSTRAR PRODUTOS
// =====================================

function mostrarProdutos() {

    if (!listaRoupas || !listaCalcados || !listaRelogios) {
        console.error("Uma ou mais listas de produtos não foram encontradas no HTML.");
        return;
    }

    listaRoupas.innerHTML = "";
    listaCalcados.innerHTML = "";
    listaRelogios.innerHTML = "";

    produtos.forEach(produto => {

        const categoria = obterCategoria(produto);

        const card = document.createElement("article");
        card.className = "produto";

        const imagem = document.createElement("img");
        imagem.src = produto.imagem || "";
        imagem.alt = produto.nome || "Produto VELLARO";
        imagem.loading = "lazy";
        imagem.style.cursor = "zoom-in";

        const informacoes = document.createElement("div");
        informacoes.className = "produto-info";

        const titulo = document.createElement("h3");
        titulo.textContent = produto.nome || "Produto";

        const descricao = document.createElement("p");
        descricao.textContent = produto.descricao || "";

        const preco = document.createElement("div");
        preco.className = "preco";
        preco.textContent = formatarPreco(produto.preco);

        const botao = document.createElement("button");
        botao.textContent = "ADICIONAR AO CARRINHO";

        botao.addEventListener("click", () => {
            adicionarCarrinho(produto.id);
        });

        informacoes.appendChild(titulo);
        informacoes.appendChild(descricao);
        informacoes.appendChild(preco);
        informacoes.appendChild(botao);

        card.appendChild(imagem);
        card.appendChild(informacoes);

        if (categoria === "roupas") {
            listaRoupas.appendChild(card);
        }

        if (categoria === "calcados") {
            listaCalcados.appendChild(card);
        }

        if (categoria === "relogios") {
            listaRelogios.appendChild(card);
        }
    });
}

// =====================================
// CARRINHO
// =====================================

function adicionarCarrinho(id) {

    const produto = produtos.find(p => String(p.id) === String(id));

    if (!produto) {
        alert("Produto não encontrado.");
        return;
    }

    const existente = carrinho.find(p => String(p.id) === String(id));

    if (existente) {
        existente.quantidade++;
    } else {
        carrinho.push({
            ...produto,
            quantidade: 1
        });
    }

    atualizarCarrinho();

    document.getElementById("carrinho").classList.add("aberto");
}

// =====================================
// ATUALIZAR CARRINHO
// =====================================

function atualizarCarrinho() {

    const itens = document.getElementById("itens-carrinho");
    const quantidade = document.getElementById("quantidade");
    const totalElemento = document.getElementById("total");

    if (!itens || !quantidade || !totalElemento) return;

    itens.innerHTML = "";

    let total = 0;
    let quantidadeTotal = 0;

    carrinho.forEach(item => {

        total += Number(item.preco) * item.quantidade;
        quantidadeTotal += item.quantidade;

        const elemento = document.createElement("div");
        elemento.className = "item-carrinho";

        const nome = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = item.nome;
        nome.appendChild(strong);

        const preco = document.createElement("p");
        preco.textContent =
            formatarPreco(item.preco) + " x " + item.quantidade;

        const remover = document.createElement("button");
        remover.textContent = "Remover";

        remover.addEventListener("click", () => {
            removerCarrinho(item.id);
        });

        const linha = document.createElement("hr");

        elemento.appendChild(nome);
        elemento.appendChild(preco);
        elemento.appendChild(remover);
        elemento.appendChild(linha);

        itens.appendChild(elemento);
    });

    quantidade.textContent = quantidadeTotal;
    totalElemento.textContent = "Total: " + formatarPreco(total);
}

// =====================================
// REMOVER PRODUTOS
// =====================================

function removerCarrinho(id) {

    const item = carrinho.find(p => String(p.id) === String(id));

    if (!item) return;

    item.quantidade--;

    if (item.quantidade <= 0) {
        carrinho = carrinho.filter(
            p => String(p.id) !== String(id)
        );
    }

    atualizarCarrinho();
}

// =====================================
// ABRIR E FECHAR CARRINHO
// =====================================

document.getElementById("abrir-carrinho")
    ?.addEventListener("click", () => {
        document.getElementById("carrinho").classList.add("aberto");
    });

document.getElementById("fechar-carrinho")
    ?.addEventListener("click", () => {
        document.getElementById("carrinho").classList.remove("aberto");
    });

// =====================================
// FINALIZAR PELO WHATSAPP
// =====================================

document.getElementById("finalizar")
    ?.addEventListener("click", () => {

        if (carrinho.length === 0) {
            alert("Seu carrinho está vazio!");
            return;
        }

        let mensagem = "Olá! Gostaria de fazer um pedido:\n\n";
        let total = 0;

        carrinho.forEach(item => {

            const subtotal = Number(item.preco) * item.quantidade;

            mensagem += `${item.nome}\n`;
            mensagem += `Quantidade: ${item.quantidade}\n`;
            mensagem += `Subtotal: ${formatarPreco(subtotal)}\n\n`;

            total += subtotal;
        });

        mensagem += `TOTAL: ${formatarPreco(total)}`;

        const link =
            `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensagem)}`;

        window.open(link, "_blank");
    });

// =====================================
// CARROSSEL DE PRODUTOS
// =====================================

function iniciarCarrosseis() {

    document.querySelectorAll(".lista-produtos").forEach(lista => {

        if (lista.parentElement.classList.contains("carrossel-container")) {
            return;
        }

        const container = document.createElement("div");
        container.className = "carrossel-container";

        lista.parentNode.insertBefore(container, lista);
        container.appendChild(lista);

        const esquerda = document.createElement("button");
        esquerda.className = "seta-carrossel seta-esquerda";
        esquerda.innerHTML = "&#8592;";
        esquerda.setAttribute("aria-label", "Produtos anteriores");

        const direita = document.createElement("button");
        direita.className = "seta-carrossel seta-direita";
        direita.innerHTML = "&#8594;";
        direita.setAttribute("aria-label", "Próximos produtos");

        container.appendChild(esquerda);
        container.appendChild(direita);

        function avancar(direcao) {

            const primeiro = lista.querySelector(".produto");

            if (!primeiro) return;

            const estilo = getComputedStyle(lista);
            const espaco = parseFloat(estilo.gap) || 0;
            const distancia = primeiro.offsetWidth + espaco;

            const limite = lista.scrollWidth - lista.clientWidth;

            if (limite <= 0) return;

            if (direcao === 1) {

                if (lista.scrollLeft >= limite - 10) {
                    lista.scrollTo({
                        left: 0,
                        behavior: "smooth"
                    });
                } else {
                    lista.scrollBy({
                        left: distancia,
                        behavior: "smooth"
                    });
                }

            } else {

                if (lista.scrollLeft <= 10) {
                    lista.scrollTo({
                        left: limite,
                        behavior: "smooth"
                    });
                } else {
                    lista.scrollBy({
                        left: -distancia,
                        behavior: "smooth"
                    });
                }
            }
        }

        direita.addEventListener("click", () => avancar(1));
        esquerda.addEventListener("click", () => avancar(-1));

    });
}

// =====================================
// VISUALIZADOR DE FOTOS
// =====================================

const visualizador = document.createElement("div");
visualizador.className = "visualizador-foto";

visualizador.innerHTML = `
    <button class="fechar-foto" aria-label="Fechar imagem">
        &times;
    </button>
    <img src="" alt="Produto ampliado">
`;

document.body.appendChild(visualizador);

const imagemAmpliada = visualizador.querySelector("img");
const botaoFecharFoto = visualizador.querySelector(".fechar-foto");

function fecharFoto() {
    visualizador.classList.remove("ativo");
    document.body.style.overflow = "";
}

document.addEventListener("click", function(event) {

    const foto = event.target.closest(
        "#lista-roupas .produto img, " +
        "#lista-calcados .produto img, " +
        "#lista-relogios .produto img"
    );

    if (!foto) return;

    imagemAmpliada.src = foto.currentSrc || foto.src;
    imagemAmpliada.alt = foto.alt;

    visualizador.classList.add("ativo");
    document.body.style.overflow = "hidden";
});

botaoFecharFoto.addEventListener("click", fecharFoto);

visualizador.addEventListener("click", function(event) {
    if (event.target === visualizador) {
        fecharFoto();
    }
});

document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        fecharFoto();
    }
});

// =====================================
// INICIALIZAR VELLARO
// =====================================

mostrarProdutos();
iniciarCarrosseis();
atualizarCarrinho();

console.log("VELLARO carregada com sucesso!");
