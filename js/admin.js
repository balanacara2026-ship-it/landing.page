
const CHAVE_PRODUTOS = "minha_loja_produtos";

let produtos = [];

try {
    const dadosSalvos = JSON.parse(
        localStorage.getItem(CHAVE_PRODUTOS) || "[]"
    );

    produtos = Array.isArray(dadosSalvos) ? dadosSalvos : [];
} catch (erro) {
    console.error("Erro ao carregar produtos:", erro);
    produtos = [];
}

// =====================================
// ELEMENTOS
// =====================================

const formulario = document.getElementById("form-produto");
const lista = document.getElementById("lista-admin");

const campoId = document.getElementById("produto-id");
const campoNome = document.getElementById("nome");
const campoDescricao = document.getElementById("descricao");
const campoPreco = document.getElementById("preco");
const campoEstoque = document.getElementById("estoque");
const campoCategoria = document.getElementById("categoria");
const campoImagem = document.getElementById("imagem");

const botaoSalvar = document.getElementById("salvar");
const botaoCancelar = document.getElementById("cancelar");

// =====================================
// CATEGORIAS
// =====================================

function obterCategoria(produto) {

    const categoria = String(produto.categoria || "")
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");

    const nome = String(produto.nome || "").toLowerCase();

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

        if (/tenis|sapato|sapatilha|sandalia|chinelo|bota|sneaker/.test(nome)) {
            return "calcados";
        }

        return "roupas";
    }

    if (/tenis|sapato|sapatilha|sandalia|chinelo|bota|sneaker/.test(nome)) {
        return "calcados";
    }

    if (nome.includes("relogio")) {
        return "relogios";
    }

    return "roupas";
}

function nomeCategoria(categoria) {

    const nomes = {
        roupas: "Roupas",
        calcados: "Calçados",
        relogios: "Relógios"
    };

    return nomes[categoria] || "Roupas";
}

// =====================================
// SEGURANÇA DE TEXTO
// =====================================

function escapar(texto) {
    return String(texto ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

// =====================================
// SALVAR DADOS
// =====================================

function salvarDados() {

    localStorage.setItem(
        CHAVE_PRODUTOS,
        JSON.stringify(produtos)
    );

    atualizarPainel();
}

// =====================================
// FORMATAR DINHEIRO
// =====================================

function dinheiro(valor) {

    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

// =====================================
// ATUALIZAR PAINEL
// =====================================

function atualizarPainel() {

    const totalProdutos = document.getElementById("total-produtos");
    const totalRoupas = document.getElementById("total-roupas");
    const totalCalcados = document.getElementById("total-calcados");
    const totalRelogios = document.getElementById("total-relogios");

    if (totalProdutos) {
        totalProdutos.textContent = produtos.length;
    }

    if (totalRoupas) {
        totalRoupas.textContent =
            produtos.filter(p => obterCategoria(p) === "roupas").length;
    }

    if (totalCalcados) {
        totalCalcados.textContent =
            produtos.filter(p => obterCategoria(p) === "calcados").length;
    }

    if (totalRelogios) {
        totalRelogios.textContent =
            produtos.filter(p => obterCategoria(p) === "relogios").length;
    }

    lista.innerHTML = "";

    if (produtos.length === 0) {
        lista.textContent = "Nenhum produto cadastrado.";
        return;
    }

    produtos.forEach(produto => {

        const card = document.createElement("article");
        card.className = "produto-admin";

        const imagem = escapar(produto.imagem);
        const nome = escapar(produto.nome);
        const categoria = obterCategoria(produto);

        card.innerHTML = `
            <img src="${imagem}" alt="${nome}">

            <div class="produto-admin-info">
                <h3>${nome}</h3>

                <strong>${dinheiro(produto.preco)}</strong>

                <p>Categoria: ${nomeCategoria(categoria)}</p>

                <p>Estoque: ${Number(produto.estoque) || 0}</p>
            </div>

            <div class="acoes">

                <button data-acao="editar" data-id="${produto.id}">
                    EDITAR
                </button>

                <button class="excluir"
                    data-acao="excluir"
                    data-id="${produto.id}">
                    EXCLUIR
                </button>

            </div>
        `;

        lista.appendChild(card);
    });
}

// =====================================
// CADASTRAR E EDITAR PRODUTOS
// =====================================

formulario.addEventListener("submit", evento => {

    evento.preventDefault();

    const id = campoId.value;
    const imagem = campoImagem.value.trim();

    if (!/^https?:\/\//i.test(imagem)) {
        alert("Informe um link de imagem válido.");
        return;
    }

    const dados = {

        id: id
            ? Number(id)
            : Math.max(0, ...produtos.map(p => Number(p.id) || 0)) + 1,

        nome: campoNome.value.trim(),

        descricao: campoDescricao.value.trim(),

        preco: Number(campoPreco.value),

        estoque: Number(campoEstoque.value),

        categoria: campoCategoria.value,

        imagem: imagem
    };

    if (
        !dados.nome ||
        !dados.descricao ||
        !Number.isFinite(dados.preco) ||
        dados.preco <= 0 ||
        !Number.isInteger(dados.estoque) ||
        dados.estoque < 0 ||
        !["roupas", "calcados", "relogios"].includes(dados.categoria)
    ) {
        alert("Confira os dados do produto.");
        return;
    }

    if (id) {

        const indice = produtos.findIndex(
            p => Number(p.id) === Number(id)
        );

        if (indice !== -1) {
            produtos[indice] = dados;
        }

    } else {

        produtos.push(dados);

    }

    salvarDados();
    limparFormulario();

    alert("Produto salvo com sucesso!");

});

// =====================================
// EDITAR E EXCLUIR
// =====================================

lista.addEventListener("click", evento => {

    const botao = evento.target.closest("button[data-acao]");

    if (!botao) return;

    const id = Number(botao.dataset.id);

    const produto = produtos.find(
        p => Number(p.id) === id
    );

    if (!produto) return;

    if (botao.dataset.acao === "editar") {

        campoId.value = produto.id;
        campoNome.value = produto.nome;
        campoDescricao.value = produto.descricao;
        campoPreco.value = produto.preco;
        campoEstoque.value = produto.estoque ?? 0;
        campoCategoria.value = obterCategoria(produto);
        campoImagem.value = produto.imagem;

        document.getElementById("titulo-formulario").textContent =
            "Editar produto";

        botaoSalvar.textContent = "SALVAR ALTERAÇÕES";

        botaoCancelar.hidden = false;

        document.getElementById("cadastro").scrollIntoView({
            behavior: "smooth"
        });
    }

    if (botao.dataset.acao === "excluir") {

        if (!confirm(`Deseja realmente excluir ${produto.nome}?`)) {
            return;
        }

        produtos = produtos.filter(
            p => Number(p.id) !== id
        );

        salvarDados();

        if (Number(campoId.value) === id) {
            limparFormulario();
        }
    }

});

// =====================================
// LIMPAR FORMULÁRIO
// =====================================

function limparFormulario() {

    formulario.reset();

    campoId.value = "";

    document.getElementById("titulo-formulario").textContent =
        "Adicionar produto";

    botaoSalvar.textContent = "SALVAR PRODUTO";

    botaoCancelar.hidden = true;
}

// =====================================
// CANCELAR EDIÇÃO
// =====================================

botaoCancelar.addEventListener("click", limparFormulario);

// =====================================
// INICIALIZAR PAINEL
// =====================================

atualizarPainel();

console.log("Painel administrativo VELLARO iniciado!");
