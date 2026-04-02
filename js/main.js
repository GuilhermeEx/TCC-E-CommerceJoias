let carrinho = [];

function carregarCarrinho() {
    const carrinhoSalvo = localStorage.getItem('carrinho');
    if (carrinhoSalvo) {
        try {
            carrinho = JSON.parse(carrinhoSalvo);
        } catch (e) {
            carrinho = [];
        }
    }
    return carrinho;
}

carregarCarrinho();

function adicionarAoCarrinho(id, nome, preco) {
    const idNum = parseInt(id);
    const precoNum = parseFloat(preco);
    const produtoExistente = carrinho.find(item => item.id === idNum);

    if (produtoExistente) {
        produtoExistente.quantidade += 1;
    } else {
        carrinho.push({
            id: idNum,
            nome: nome,
            preco: precoNum,
            quantidade: 1
        });
    }

    salvarCarrinho();
    alert(`${nome} adicionado ao carrinho!`);
    atualizarContadorCarrinho();
}

function salvarCarrinho() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function removerDoCarrinho(id) {
    const idNumerico = parseInt(id);
    carrinho = carrinho.filter(item => item.id !== idNumerico);
    salvarCarrinho();
    atualizarContadorCarrinho();
    exibirCarrinho();
}

function atualizarContadorCarrinho() {
    const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
    const linkCarrinho = document.querySelector('a[href="carrinho.html"]');
    if (linkCarrinho) {
        linkCarrinho.textContent = `Carrinho (${totalItens})`;
    }
}

function calcularTotal() {
    return carrinho.reduce((total, item) => total + (item.preco * item.quantidade), 0);
}

function exibirCarrinho() {
    const containerCarrinho = document.getElementById('carrinho-items');
    if (!containerCarrinho) return;

    if (carrinho.length === 0) {
        containerCarrinho.innerHTML = '<p>Seu carrinho está vazio</p>';
        return;
    }

    let html = '<table class="tabela-carrinho"><thead><tr><th>Produto</th><th>Preço</th><th>Quantidade</th><th>Subtotal</th><th>Ação</th></tr></thead><tbody>';

    carrinho.forEach(item => {
        const subtotal = item.preco * item.quantidade;
        html += `
            <tr>
                <td>${item.nome}</td>
                <td>R$ ${item.preco.toFixed(2)}</td>
                <td>${item.quantidade}</td>
                <td>R$ ${subtotal.toFixed(2)}</td>
                <td><button class="btn-remover" onclick="removerDoCarrinho(${item.id})">Remover</button></td>
            </tr>
        `;
    });

    html += '</tbody></table>';
    html += `<div class="resumo-carrinho">
        <h3>Total: R$ ${calcularTotal().toFixed(2)}</h3>
        <button class="btn btn-primary" onclick="finalizarCompra()">Finalizar Compra</button>
    </div>`;

    containerCarrinho.innerHTML = html;
}

function validarFormularioContato(event) {
    event.preventDefault();
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    if (nome === '' || email === '' || !validarEmail(email) || mensagem === '') {
        alert('Por favor, preencha todos os campos corretamente.');
        return false;
    }

    alert('Mensagem enviada com sucesso!');
    event.target.reset();
    return true;
}

function validarEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function toggleMenuMobile() {
    const navbar = document.querySelector('.navbar');
    if (navbar) navbar.classList.toggle('ativo');
}

function finalizarCompra() {
    if (carrinho.length === 0) {
        alert('Seu carrinho está vazio!');
        return;
    }
    alert(`Compra de R$ ${calcularTotal().toFixed(2)} finalizada!`);
    carrinho = [];
    salvarCarrinho();
    atualizarContadorCarrinho();
    exibirCarrinho();
}

document.addEventListener('DOMContentLoaded', function() {
    atualizarContadorCarrinho();
    if (document.getElementById('carrinho-items')) exibirCarrinho();

    document.querySelectorAll('.btn-adicionar').forEach(botao => {
        botao.addEventListener('click', function() {
            adicionarAoCarrinho(this.dataset.id, this.dataset.nome, this.dataset.preco);
        });
    });

    const formularioContato = document.getElementById('formulario-contato');
    if (formularioContato) formularioContato.addEventListener('submit', validarFormularioContato);
});
