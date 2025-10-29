// ========== DADOS DOS PRODUTOS COM IMAGENS ==========
const produtos = [
    {
        id: 1,
        nome: 'Sofá Confortável',
        descricao: 'Sofá de 3 lugares em couro premium com design moderno e confortável',
        preco: 1299.99,
        categoria: 'sofas',
        imagem: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop',
        desconto: 15,
        rating: 4.8,
        cores: ['Marrom', 'Cinza', 'Preto', 'Bege'],
        detalhes: [
            { tipo: 'checkbox', label: 'Pés de madeira', valor: true },
            { tipo: 'checkbox', label: 'Almofadas removíveis', valor: true },
            { tipo: 'radio', label: 'Tamanho', opcoes: ['Pequeno (2 lugares)', 'Médio (3 lugares)', 'Grande (4 lugares)'], selecionado: 'Médio (3 lugares)' }
        ]
    },
    {
        id: 2,
        nome: 'Poltrona Moderna',
        descricao: 'Poltrona com design contemporâneo e acabamento premium',
        preco: 599.99,
        categoria: 'cadeiras',
        imagem: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&h=400&fit=crop',
        desconto: 0,
        rating: 4.5,
        cores: ['Cinza', 'Azul', 'Vermelho', 'Branco'],
        detalhes: [
            { tipo: 'checkbox', label: 'Encosto reclinável', valor: false },
            { tipo: 'radio', label: 'Material', opcoes: ['Couro', 'Tecido', 'Veludo'], selecionado: 'Tecido' }
        ]
    },
    {
        id: 3,
        nome: 'Mesa de Centro',
        descricao: 'Mesa de madeira maciça com tampo de vidro temperado',
        preco: 449.99,
        categoria: 'mesas',
        imagem: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop',
        desconto: 20,
        rating: 4.7,
        cores: ['Madeira Clara', 'Madeira Escura', 'Preto'],
        detalhes: [
            { tipo: 'radio', label: 'Tamanho', opcoes: ['Pequeno (60x40cm)', 'Médio (80x50cm)', 'Grande (100x60cm)'], selecionado: 'Médio (80x50cm)' },
            { tipo: 'checkbox', label: 'Com prateleira inferior', valor: true }
        ]
    },
    {
        id: 4,
        nome: 'Luminária Decorativa',
        descricao: 'Luminária LED com controle remoto e 16 cores diferentes',
        preco: 199.99,
        categoria: 'decoracao',
        imagem: 'https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=500&h=400&fit=crop',
        desconto: 10,
        rating: 4.6,
        cores: ['Branco', 'Preto', 'Dourado'],
        detalhes: [
            { tipo: 'radio', label: 'Tipo', opcoes: ['Luminária de Piso', 'Luminária de Mesa', 'Luminária de Parede'], selecionado: 'Luminária de Mesa' },
            { tipo: 'checkbox', label: 'Com controle remoto', valor: true }
        ]
    },
    {
        id: 5,
        nome: 'Espelho Decorativo',
        descricao: 'Espelho grande com moldura dourada e design elegante',
        preco: 349.99,
        categoria: 'decoracao',
        imagem: 'https://images.unsplash.com/photo-1578500494198-246f612d03b3?w=500&h=400&fit=crop',
        desconto: 0,
        rating: 4.4,
        cores: ['Dourado', 'Prata', 'Bronze'],
        detalhes: [
            { tipo: 'radio', label: 'Tamanho', opcoes: ['60x80cm', '80x100cm', '100x120cm'], selecionado: '80x100cm' },
            { tipo: 'checkbox', label: 'Espelho biselado', valor: true }
        ]
    },
    {
        id: 6,
        nome: 'Estante de Livros',
        descricao: 'Estante de madeira com 5 prateleiras e design moderno',
        preco: 799.99,
        categoria: 'mesas',
        imagem: 'https://images.unsplash.com/photo-1594727327948-b1b63d715207?w=500&h=400&fit=crop',
        desconto: 25,
        rating: 4.9,
        cores: ['Madeira Natural', 'Branco', 'Preto'],
        detalhes: [
            { tipo: 'radio', label: 'Altura', opcoes: ['Baixa (1.5m)', 'Média (1.8m)', 'Alta (2.1m)'], selecionado: 'Média (1.8m)' },
            { tipo: 'checkbox', label: 'Com rodízios', valor: false }
        ]
    },
    {
        id: 7,
        nome: 'Almofadas Decorativas',
        descricao: 'Conjunto de 4 almofadas coloridas com design moderno',
        preco: 129.99,
        categoria: 'decoracao',
        imagem: 'https://images.unsplash.com/photo-1584622614875-e51df1bdc82f?w=500&h=400&fit=crop',
        desconto: 5,
        rating: 4.3,
        cores: ['Colorido', 'Tons Neutros', 'Tons Quentes'],
        detalhes: [
            { tipo: 'radio', label: 'Tamanho', opcoes: ['Pequeno (30x30cm)', 'Médio (40x40cm)', 'Grande (50x50cm)'], selecionado: 'Médio (40x40cm)' },
            { tipo: 'checkbox', label: 'Com enchimento de espuma', valor: true }
        ]
    },
    {
        id: 8,
        nome: 'Tapete Persa',
        descricao: 'Tapete artesanal 2x3 metros com padrão tradicional',
        preco: 899.99,
        categoria: 'decoracao',
        imagem: 'https://images.unsplash.com/photo-1565636192335-14c46fa1120d?w=500&h=400&fit=crop',
        desconto: 30,
        rating: 4.8,
        cores: ['Vermelho', 'Azul', 'Bege', 'Marrom'],
        detalhes: [
            { tipo: 'radio', label: 'Tamanho', opcoes: ['1.5x2m', '2x3m', '2.5x3.5m'], selecionado: '2x3m' },
            { tipo: 'checkbox', label: 'Antiderrapante', valor: true }
        ]
    },
    {
        id: 9,
        nome: 'Cadeira de Escritório',
        descricao: 'Cadeira ergonômica com apoio lombar e altura ajustável',
        preco: 699.99,
        categoria: 'cadeiras',
        imagem: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=500&h=400&fit=crop',
        desconto: 12,
        rating: 4.6,
        cores: ['Preto', 'Cinza', 'Azul'],
        detalhes: [
            { tipo: 'checkbox', label: 'Com braços ajustáveis', valor: true },
            { tipo: 'checkbox', label: 'Com rodas', valor: true },
            { tipo: 'radio', label: 'Tipo de encosto', opcoes: ['Baixo', 'Médio', 'Alto'], selecionado: 'Alto' }
        ]
    },
    {
        id: 10,
        nome: 'Prateleira Flutuante',
        descricao: 'Prateleira de vidro com suporte invisível e design moderno',
        preco: 249.99,
        categoria: 'mesas',
        imagem: 'https://images.unsplash.com/photo-1594727327948-b1b63d715207?w=500&h=400&fit=crop',
        desconto: 0,
        rating: 4.5,
        cores: ['Vidro Transparente', 'Vidro Fumê'],
        detalhes: [
            { tipo: 'radio', label: 'Tamanho', opcoes: ['60cm', '80cm', '100cm'], selecionado: '80cm' },
            { tipo: 'checkbox', label: 'Com suporte duplo', valor: false }
        ]
    },
    {
        id: 11,
        nome: 'Quadro Abstrato',
        descricao: 'Quadro com arte abstrata moderna e cores vibrantes',
        preco: 299.99,
        categoria: 'decoracao',
        imagem: 'https://images.unsplash.com/photo-1578926078328-123456789012?w=500&h=400&fit=crop',
        desconto: 15,
        rating: 4.7,
        cores: ['Colorido', 'Preto e Branco', 'Tons Quentes'],
        detalhes: [
            { tipo: 'radio', label: 'Tamanho', opcoes: ['Pequeno (40x50cm)', 'Médio (60x80cm)', 'Grande (80x100cm)'], selecionado: 'Médio (60x80cm)' },
            { tipo: 'checkbox', label: 'Com moldura', valor: true }
        ]
    },
    {
        id: 12,
        nome: 'Sofá Cama',
        descricao: 'Sofá conversível em cama confortável com design elegante',
        preco: 1599.99,
        categoria: 'sofas',
        imagem: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=400&fit=crop',
        desconto: 20,
        rating: 4.9,
        cores: ['Cinza', 'Bege', 'Azul Marinho'],
        detalhes: [
            { tipo: 'checkbox', label: 'Com colchão de espuma', valor: true },
            { tipo: 'checkbox', label: 'Com almofadas', valor: true },
            { tipo: 'radio', label: 'Mecanismo de abertura', opcoes: ['Manual', 'Automático'], selecionado: 'Manual' }
        ]
    }
];

// ========== VARIÁVEIS GLOBAIS ==========
let usuarioLogado = null;
let tipoUsuario = null;
let carrinho = [];
let filtroAtual = 'todos';
let buscaAtual = '';
let produtoSelecionado = null;
let corSelecionada = null;
let detalhesSelecionados = {};

// ========== INICIALIZAÇÃO ==========
document.addEventListener('DOMContentLoaded', () => {
    configurarLogin();
});

// ========== SISTEMA DE LOGIN ==========
function configurarLogin() {
    const loginForm = document.getElementById('loginForm');
    const registroForm = document.getElementById('registroForm');
    const loginTabs = document.querySelectorAll('.login-tab-btn');

    // Alternar entre abas
    loginTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            document.querySelectorAll('.login-tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabName + '-tab').classList.add('active');
            loginTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // Formulário de Login
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginForm.querySelector('input[type="email"]').value;
        const tipoSelecionado = document.querySelector('input[name="userType"]:checked').value;
        
        usuarioLogado = email;
        tipoUsuario = tipoSelecionado;
        
        realizarLogin();
    });

    // Formulário de Registro
    registroForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const nome = registroForm.querySelector('input[type="text"]').value;
        const email = registroForm.querySelectorAll('input[type="email"]')[0].value;
        const tipoSelecionado = document.querySelector('input[name="registroType"]:checked').value;
        
        usuarioLogado = email;
        tipoUsuario = tipoSelecionado;
        
        realizarLogin();
    });
}

function realizarLogin() {
    // Ocultar modal de login
    document.getElementById('loginModal').style.display = 'none';
    
    // Mostrar conteúdo principal
    document.getElementById('navbar').style.display = 'block';
    document.getElementById('mainContent').style.display = 'block';
    
    // Atualizar nome do usuário
    const nomeExibicao = usuarioLogado.split('@')[0];
    document.getElementById('userNameDisplay').textContent = `Olá, ${nomeExibicao}!`;
    
    // Mostrar carrinho apenas para clientes
    if (tipoUsuario === 'cliente') {
        document.getElementById('carrinhoIcon').style.display = 'block';
    }
    
    // Inicializar produtos
    renderizarProdutos(produtos);
    configurarFiltros();
    configurarBusca();
    configurarCarrinho();
    configurarFormContato();
    configurarVendedor();
    
    mostrarNotificacao(`Bem-vindo, ${nomeExibicao}! (${tipoUsuario})`);
}

function logout() {
    usuarioLogado = null;
    tipoUsuario = null;
    carrinho = [];
    
    document.getElementById('loginModal').style.display = 'flex';
    document.getElementById('navbar').style.display = 'none';
    document.getElementById('mainContent').style.display = 'none';
    document.getElementById('loginForm').reset();
    document.getElementById('registroForm').reset();
    
    mostrarNotificacao('Você saiu da sua conta');
}

function voltarHome() {
    window.scrollTo(0, 0);
    document.getElementById('vendedor-section').style.display = tipoUsuario === 'vendedor' ? 'block' : 'none';
}

// ========== RENDERIZAÇÃO DE PRODUTOS ==========
function renderizarProdutos(produtosParaRender) {
    const grid = document.getElementById('produtosGrid');
    grid.innerHTML = '';

    produtosParaRender.forEach((produto, index) => {
        const card = document.createElement('div');
        card.className = 'produto-card';
        card.style.animationDelay = `${index * 0.1}s`;

        const precoComDesconto = produto.desconto > 0 
            ? (produto.preco * (1 - produto.desconto / 100)).toFixed(2)
            : produto.preco.toFixed(2);

        card.innerHTML = `
            <div class="produto-imagem">
                <img src="${produto.imagem}" alt="${produto.nome}" onerror="this.src='https://via.placeholder.com/500x400?text=${produto.nome}'">
                ${produto.desconto > 0 ? `<div class="desconto-badge">-${produto.desconto}%</div>` : ''}
            </div>
            <div class="produto-info">
                <h3 class="produto-nome">${produto.nome}</h3>
                <p class="produto-descricao">${produto.descricao}</p>
                <div class="produto-rating">
                    ${'⭐'.repeat(Math.floor(produto.rating))} ${produto.rating}
                </div>
                <div class="produto-preco">
                    ${produto.desconto > 0 ? `<span style="text-decoration: line-through; color: #999; font-size: 0.9rem;">R$ ${produto.preco.toFixed(2)}</span><br>` : ''}
                    R$ ${precoComDesconto}
                </div>
                <button class="btn-adicionar" onclick="abrirDetalhes(${produto.id})">
                    👁️ Ver Detalhes
                </button>
            </div>
        `;

        grid.appendChild(card);
    });
}

// ========== DETALHES DO PRODUTO ==========
function abrirDetalhes(produtoId) {
    produtoSelecionado = produtos.find(p => p.id === produtoId);
    if (!produtoSelecionado) return;

    corSelecionada = produtoSelecionado.cores[0];
    detalhesSelecionados = {};

    // Preencher informações
    document.getElementById('produtoNomeDetalhes').textContent = produtoSelecionado.nome;
    document.getElementById('produtoDescricaoDetalhes').textContent = produtoSelecionado.descricao;
    
    const precoComDesconto = produtoSelecionado.desconto > 0 
        ? (produtoSelecionado.preco * (1 - produtoSelecionado.desconto / 100)).toFixed(2)
        : produtoSelecionado.preco.toFixed(2);
    
    document.getElementById('produtoPrecoDetalhes').textContent = `R$ ${precoComDesconto}`;
    document.getElementById('produtoImagemGrande').src = produtoSelecionado.imagem;
    
    const ratingHtml = '⭐'.repeat(Math.floor(produtoSelecionado.rating)) + ` ${produtoSelecionado.rating}`;
    document.getElementById('produtoRatingDetalhes').innerHTML = ratingHtml;

    // Renderizar cores
    renderizarCores();

    // Renderizar detalhes
    renderizarDetalhes();

    // Resetar quantidade
    document.getElementById('quantidadeInput').value = 1;

    // Mostrar modal
    document.getElementById('produtoModal').style.display = 'block';
}

function renderizarCores() {
    const container = document.getElementById('coresContainer');
    container.innerHTML = '';

    const coresMap = {
        'Marrom': '#8B4513',
        'Cinza': '#808080',
        'Preto': '#000000',
        'Bege': '#F5F5DC',
        'Branco': '#FFFFFF',
        'Azul': '#0066CC',
        'Vermelho': '#FF0000',
        'Dourado': '#FFD700',
        'Prata': '#C0C0C0',
        'Bronze': '#CD7F32',
        'Madeira Clara': '#D2B48C',
        'Madeira Escura': '#654321',
        'Madeira Natural': '#8B6914',
        'Azul Marinho': '#000080',
        'Tons Neutros': '#A9A9A9',
        'Tons Quentes': '#CD853F',
        'Vidro Transparente': '#E8F4F8',
        'Vidro Fumê': '#696969',
        'Preto e Branco': '#808080',
        'Colorido': '#FF69B4'
    };

    produtoSelecionado.cores.forEach(cor => {
        const corDiv = document.createElement('div');
        corDiv.className = 'cor-opcao';
        if (cor === corSelecionada) corDiv.classList.add('selecionada');
        
        const corHex = coresMap[cor] || '#CCCCCC';
        corDiv.style.backgroundColor = corHex;
        corDiv.title = cor;
        
        corDiv.addEventListener('click', () => {
            document.querySelectorAll('.cor-opcao').forEach(c => c.classList.remove('selecionada'));
            corDiv.classList.add('selecionada');
            corSelecionada = cor;
        });

        container.appendChild(corDiv);
    });
}

function renderizarDetalhes() {
    const container = document.getElementById('detalhesContainer');
    container.innerHTML = '';

    produtoSelecionado.detalhes.forEach((detalhe, index) => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'detalhe-item';

        if (detalhe.tipo === 'checkbox') {
            itemDiv.innerHTML = `
                <label>
                    <input type="checkbox" data-index="${index}" ${detalhe.valor ? 'checked' : ''}>
                    ${detalhe.label}
                </label>
            `;
            itemDiv.querySelector('input').addEventListener('change', (e) => {
                detalhesSelecionados[index] = e.target.checked;
            });
            detalhesSelecionados[index] = detalhe.valor;
        } else if (detalhe.tipo === 'radio') {
            itemDiv.innerHTML = `
                <div style="width: 100%;">
                    <strong>${detalhe.label}:</strong>
                    <div style="margin-top: 0.5rem; display: flex; flex-direction: column; gap: 0.5rem;">
                        ${detalhe.opcoes.map((opcao, i) => `
                            <label>
                                <input type="radio" name="detalhe-${index}" value="${opcao}" ${opcao === detalhe.selecionado ? 'checked' : ''}>
                                ${opcao}
                            </label>
                        `).join('')}
                    </div>
                </div>
            `;
            itemDiv.querySelectorAll('input').forEach(input => {
                input.addEventListener('change', (e) => {
                    if (e.target.checked) {
                        detalhesSelecionados[index] = e.target.value;
                    }
                });
            });
            detalhesSelecionados[index] = detalhe.selecionado;
        }

        container.appendChild(itemDiv);
    });
}

function aumentarQuantidade() {
    const input = document.getElementById('quantidadeInput');
    input.value = parseInt(input.value) + 1;
}

function diminuirQuantidade() {
    const input = document.getElementById('quantidadeInput');
    if (parseInt(input.value) > 1) {
        input.value = parseInt(input.value) - 1;
    }
}

function adicionarAoCarrinhoDetalhes() {
    if (!produtoSelecionado) return;

    const quantidade = parseInt(document.getElementById('quantidadeInput').value);
    const precoComDesconto = produtoSelecionado.desconto > 0 
        ? produtoSelecionado.preco * (1 - produtoSelecionado.desconto / 100)
        : produtoSelecionado.preco;

    const itemCarrinho = {
        id: produtoSelecionado.id,
        nome: produtoSelecionado.nome,
        preco: precoComDesconto,
        quantidade: quantidade,
        cor: corSelecionada,
        detalhes: detalhesSelecionados,
        imagem: produtoSelecionado.imagem
    };

    carrinho.push(itemCarrinho);
    atualizarContadorCarrinho();
    
    document.getElementById('produtoModal').style.display = 'none';
    mostrarNotificacao(`${produtoSelecionado.nome} adicionado ao carrinho!`);
}

// ========== FILTROS ==========
function configurarFiltros() {
    const botoesFiltro = document.querySelectorAll('.filtro-btn');
    
    botoesFiltro.forEach(botao => {
        botao.addEventListener('click', function() {
            botoesFiltro.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            filtroAtual = this.getAttribute('data-filtro');
            atualizarProdutos();
        });
    });
}

// ========== BUSCA ==========
function configurarBusca() {
    const inputBusca = document.getElementById('busca');
    
    inputBusca.addEventListener('input', function() {
        buscaAtual = this.value.toLowerCase();
        atualizarProdutos();
    });
}

// ========== ATUALIZAR PRODUTOS ==========
function atualizarProdutos() {
    let produtosFiltrados = produtos;

    if (filtroAtual !== 'todos') {
        produtosFiltrados = produtosFiltrados.filter(p => p.categoria === filtroAtual);
    }

    if (buscaAtual) {
        produtosFiltrados = produtosFiltrados.filter(p => 
            p.nome.toLowerCase().includes(buscaAtual) ||
            p.descricao.toLowerCase().includes(buscaAtual)
        );
    }

    renderizarProdutos(produtosFiltrados);
}

// ========== CARRINHO ==========
function atualizarContadorCarrinho() {
    const contador = document.querySelector('.carrinho-count');
    const total = carrinho.reduce((sum, item) => sum + item.quantidade, 0);
    contador.textContent = total;
}

function configurarCarrinho() {
    const carrinhoIcon = document.getElementById('carrinhoIcon');
    const modal = document.getElementById('carrinhoModal');
    const closeBtn = document.querySelector('.close');

    if (carrinhoIcon) {
        carrinhoIcon.addEventListener('click', () => {
            renderizarCarrinho();
            modal.style.display = 'block';
        });
    }

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });

    const btnCheckout = document.querySelector('.btn-checkout');
    btnCheckout.addEventListener('click', () => {
        if (carrinho.length > 0) {
            mostrarNotificacao('Compra finalizada com sucesso! 🎉');
            carrinho = [];
            atualizarContadorCarrinho();
            modal.style.display = 'none';
        } else {
            mostrarNotificacao('Seu carrinho está vazio!');
        }
    });
}

function renderizarCarrinho() {
    const carrinhoItems = document.getElementById('carrinhoItems');
    const totalCarrinho = document.getElementById('totalCarrinho');

    carrinhoItems.innerHTML = '';

    if (carrinho.length === 0) {
        carrinhoItems.innerHTML = '<p style="text-align: center; color: #999;">Seu carrinho está vazio</p>';
        totalCarrinho.textContent = '0.00';
        return;
    }

    let total = 0;

    carrinho.forEach((item, index) => {
        const subtotal = item.preco * item.quantidade;
        total += subtotal;

        const detalhesStr = Object.entries(item.detalhes)
            .map(([key, value]) => `${value}`)
            .join(', ');

        const itemDiv = document.createElement('div');
        itemDiv.className = 'carrinho-item';
        itemDiv.innerHTML = `
            <div>
                <div class="carrinho-item-nome">${item.nome}</div>
                <div class="carrinho-item-detalhes">
                    Cor: ${item.cor} | Qtd: ${item.quantidade}
                    ${detalhesStr ? `<br>Detalhes: ${detalhesStr}` : ''}
                </div>
            </div>
            <div style="text-align: right;">
                <div class="carrinho-item-preco">R$ ${subtotal.toFixed(2)}</div>
                <button onclick="removerDoCarrinho(${index})" style="background: #ff6b6b; color: white; border: none; padding: 0.3rem 0.8rem; border-radius: 5px; cursor: pointer; font-size: 0.8rem; margin-top: 0.3rem;">Remover</button>
            </div>
        `;
        carrinhoItems.appendChild(itemDiv);
    });

    totalCarrinho.textContent = total.toFixed(2);
}

function removerDoCarrinho(index) {
    carrinho.splice(index, 1);
    atualizarContadorCarrinho();
    renderizarCarrinho();
    mostrarNotificacao('Produto removido do carrinho');
}

// ========== NOTIFICAÇÕES ==========
function mostrarNotificacao(mensagem) {
    const notificacao = document.createElement('div');
    notificacao.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #8B4513, #FF6B6B);
        color: white;
        padding: 1rem 2rem;
        border-radius: 8px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
        z-index: 3500;
        animation: slideInRight 0.3s ease;
        font-weight: 500;
    `;
    notificacao.textContent = mensagem;

    document.body.appendChild(notificacao);

    setTimeout(() => {
        notificacao.style.animation = 'slideInLeft 0.3s ease reverse';
        setTimeout(() => notificacao.remove(), 300);
    }, 3000);
}

// ========== FORMULÁRIO DE CONTATO ==========
function configurarFormContato() {
    const form = document.getElementById('contatoForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        mostrarNotificacao('Mensagem enviada com sucesso! Entraremos em contato em breve.');
        form.reset();
    });
}

// ========== MODAL DE DETALHES - FECHAR ==========
document.addEventListener('DOMContentLoaded', () => {
    const closeBtn = document.querySelector('.close-produto');
    const modal = document.getElementById('produtoModal');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.style.display = 'none';
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
});

// ========== PARALLAX ==========
window.addEventListener('scroll', () => {
    const shapes = document.querySelectorAll('.geometric-shape');
    const scrollY = window.scrollY;

    shapes.forEach((shape, index) => {
        shape.style.transform = `translateY(${scrollY * (0.5 + index * 0.1)}px)`;
    });
});


// ========== SISTEMA DE VENDEDOR ==========
let produtosVendedor = [];

function abrirVendedor(event) {
    event.preventDefault();
    document.getElementById('vendedor-section').scrollIntoView({behavior: 'smooth'});
}

function configurarVendedor() {
    // Mostrar/ocultar seção de vendedor
    const vendedorSection = document.getElementById('vendedor-section');
    if (tipoUsuario === 'vendedor') {
        vendedorSection.style.display = 'block';
        document.getElementById('linkVendedor').style.display = 'block';
    } else {
        vendedorSection.style.display = 'none';
        document.getElementById('linkVendedor').style.display = 'none';
    }

    // Configurar abas do vendedor
    const vendedorTabs = document.querySelectorAll('.vendedor-tab-btn');
    vendedorTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const tabName = tab.getAttribute('data-tab');
            document.querySelectorAll('.vendedor-tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(tabName + '-tab').classList.add('active');
            vendedorTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            if (tabName === 'meus-produtos') {
                renderizarMeusProdutos();
            }
        });
    });

    // Formulário de venda
    const formVender = document.getElementById('formVenderProduto');
    formVender.addEventListener('submit', (e) => {
        e.preventDefault();

        const inputs = formVender.querySelectorAll('input, textarea, select');
        const nome = inputs[0].value;
        const descricao = inputs[1].value;
        const preco = parseFloat(inputs[2].value);
        const desconto = parseInt(inputs[3].value);
        const categoria = inputs[4].value;
        const cores = inputs[5].value.split(',').map(c => c.trim());
        const imagem = inputs[6].value;
        const rating = parseFloat(inputs[7].value);

        const novoProduto = {
            id: Math.max(...produtos.map(p => p.id), 0) + 1,
            nome,
            descricao,
            preco,
            categoria,
            imagem,
            desconto,
            rating,
            cores,
            detalhes: [
                { tipo: 'checkbox', label: 'Produto de qualidade', valor: true }
            ],
            vendedor: usuarioLogado
        };

        produtosVendedor.push(novoProduto);
        produtos.push(novoProduto);

        mostrarNotificacao('Produto publicado com sucesso! 🎉');
        formVender.reset();
        atualizarProdutos();
    });
}

function renderizarMeusProdutos() {
    const container = document.getElementById('meusProdutosContainer');
    container.innerHTML = '';

    const meusProdutos = produtosVendedor.filter(p => p.vendedor === usuarioLogado);

    if (meusProdutos.length === 0) {
        container.innerHTML = '<div class="mensagem-vazio">Você ainda não publicou nenhum produto. Comece a vender agora!</div>';
        return;
    }

    meusProdutos.forEach(produto => {
        const precoComDesconto = produto.desconto > 0 
            ? (produto.preco * (1 - produto.desconto / 100)).toFixed(2)
            : produto.preco.toFixed(2);

        const card = document.createElement('div');
        card.className = 'meu-produto-card';
        card.innerHTML = `
            <img src="${produto.imagem}" alt="${produto.nome}" onerror="this.src='https://via.placeholder.com/300x200?text=${produto.nome}'">
            <h3>${produto.nome}</h3>
            <p>${produto.descricao.substring(0, 60)}...</p>
            <div class="meu-produto-preco">R$ ${precoComDesconto}</div>
            <div class="meu-produto-acoes">
                <button class="btn-editar" onclick="editarProduto(${produto.id})">✏️ Editar</button>
                <button class="btn-deletar" onclick="deletarProduto(${produto.id})">🗑️ Deletar</button>
            </div>
        `;
        container.appendChild(card);
    });
}

function editarProduto(produtoId) {
    mostrarNotificacao('Função de edição em desenvolvimento! 🔄');
}

function deletarProduto(produtoId) {
    if (confirm('Tem certeza que deseja deletar este produto?')) {
        produtosVendedor = produtosVendedor.filter(p => p.id !== produtoId);
        produtos = produtos.filter(p => p.id !== produtoId);
        renderizarMeusProdutos();
        atualizarProdutos();
        mostrarNotificacao('Produto deletado com sucesso! ✓');
    }
}
