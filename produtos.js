const produtos = [
    /* Overdrive */
    {
        id: 1,
        urlImage: 'https://http2.mlstatic.com/D_NQ_NP_2X_881258-MLA99387083442_112025-F.webp',
        name: 'Tube screemer',
        brand: "ibanez",
        model: "Ts9",
        color: "green",
        price: 998,
        qtd: 8
    },
    {
        id: 2,
        urlImage: 'https://http2.mlstatic.com/D_NQ_NP_2X_921145-MLA99558120086_122025-F.webp',
        name: 'Distortion',
        brand: "Boss",
        model: "Ds-1",
        color: "yellow",
        price: 126,
        qtd: 8
    },
    {
        id: 3,
        urlImage: 'https://http2.mlstatic.com/D_NQ_NP_2X_900251-MLB92367105443_092025-F-pedal-boss-os2-overdrive-distortion-os2-para-guitarra.webp',
        name: 'Overdrive / Distortion',
        brand: "Boss",
        model: "OS-2",
        color: "yellow",
        price: 150,
        qtd: 8
    },
    {
        id: 4,
        urlImage: 'https://http2.mlstatic.com/D_NQ_NP_2X_836933-MLB92394671599_092025-F-pedal-boss-bd2b50a-blues-driver-edicao-especial-50-anos.webp',
        name: 'Blues Driver',
        brand: "Boss",
        model: "BD-2",
        color: "Blue",
        price: 850,
        qtd: 3
    },
    {
        id: 5,
        urlImage: 'https://http2.mlstatic.com/D_NQ_NP_2X_727032-MLA52871698351_122022-F.webp',
        name: 'Super Overdrive',
        brand: "Boss",
        model: "OD-200",
        color: "yellow",
        price: 2240,
        qtd: 8
    },
    /* Distorção */
    {
        id: 6,
        urlImage: 'https://http2.mlstatic.com/D_NQ_NP_2X_850887-MLA99454016682_112025-F.webp',
        name: 'Metal Zone',
        brand: "Boss",
        model: "MT-2",
        color: "Blacl",
        price: 440,
        qtd: 10
    },
    {
        id: 7,
        urlImage: 'https://http2.mlstatic.com/D_NQ_NP_2X_913639-MLA99870118849_112025-F.webp',
        name: 'Over Drive / Distortion',
        brand: "Boss",
        model: "OS-2",
        color: "Yellow",
        price: 540,
        qtd: 2
    },
    {
        id: 7,
        urlImage: 'https://http2.mlstatic.com/D_NQ_NP_2X_833621-MLA99368384788_112025-F.webp',
        name: 'Amp & Cabinet',
        brand: "Boss",
        model: "IR-2",
        color: "Yellow",
        price: 2540,
        qtd: 4
    },
    {
        id: 8,
        urlImage: 'https://http2.mlstatic.com/D_NQ_NP_2X_846320-MLA99451702990_112025-F.webp',
        name: 'Power Stack',
        brand: "Boss",
        model: "ST-2",
        color: "Yellow",
        price: 1540,
        qtd: 4
    },
];
/* 
Se nenhum botão estiver selecionado, mostre todas as categorias e todos os itens.
Se o botão pedais for selecionado, mostre todas as categorias de pedais e seus itens

*/
// ======================================
// CONTADOR DE PRODUTOS
// ======================================

const mostrarQuantidadeDeProdutos = (lista = produtos) => {

    document.querySelector('.qtdCategories').innerHTML = `
        <ion-icon class="box" name="cube-outline"></ion-icon>
        Produtos disponíveis <span>${lista.length}</span>
    `;
};


// ======================================
// RENDERIZAÇÃO DOS PRODUTOS
// ======================================

const mostrarDadosEmTela = (listaProdutos) => {

    const products = document.querySelector('.products');

    let html = '';

    listaProdutos.map(prod => {

        html += `
            <li class="product">
               <img src="${prod.urlImage}" />

                <div>
                    <div class="name">
                        <strong>${prod.name}</strong>
                    </div>

                    <div class="brand">
                        ${prod.brand} ${prod.model}
                    </div>

                    <div class="price">
                        <strong>
                            ${prod.price.toLocaleString('pt-BR', {
                                style: 'currency',
                                currency: 'BRL'
                            })}
                        </strong>
                    </div>

                    <div class="qtd">
                        ${prod.qtd} unidades disponíveis
                    </div>
                </div>
            </li>
        `;
    });

    products.innerHTML = html;

    mostrarQuantidadeDeProdutos(listaProdutos);
};


// ======================================
// FILTRO GENÉRICO
// ======================================

const filtrarProdutos = (termo) => {

    termo = termo.toLowerCase().trim();

    // Botão Geral
    if (termo === 'geral' || termo === '') {

        document
            .querySelector('.alertMsg')
            .classList.add('elementHidden');

        mostrarDadosEmTela(produtos);

        return;
    }

    const produtosFiltrados = produtos.filter(prod =>

        prod.name.toLowerCase().includes(termo) ||
        prod.brand.toLowerCase().includes(termo) ||
        prod.model.toLowerCase().includes(termo)

    );

    if (produtosFiltrados.length === 0) {

        document
            .querySelector('.alertMsg')
            .classList.remove('elementHidden');

        return;
    }

    document
        .querySelector('.alertMsg')
        .classList.add('elementHidden');

    mostrarDadosEmTela(produtosFiltrados);
};


// ======================================
// BUSCA PELO INPUT
// ======================================

const buscarProdutos = () => {

    const valorBusca = document
        .querySelector('#inputBusca')
        .value;

    filtrarProdutos(valorBusca);
};

// ======================================
// MENOR PREÇO
// ======================================

const ordenarPorMenorPreco = () => {

    const produtosOrdenados = [...produtos]
        .sort((a, b) => a.price - b.price);

    mostrarDadosEmTela(produtosOrdenados);
};


// ======================================
// FILTROS DOS BOTÕES
// ======================================

document
    .querySelectorAll('.btnFiltro')
    .forEach(botao => {

        botao.addEventListener('click', () => {

            const termo = botao.textContent;

            // Atualiza o input visualmente
            document.querySelector('#inputBusca').value = termo;

            filtrarProdutos(termo);

        });

    });


// ======================================
// FECHAR MODAL
// ======================================

const closeModal = () => {

    document
        .querySelector('.alertMsg')
        .classList.add('elementHidden');
};


// ======================================
// ORDENAÇÃO POR MENOR PREÇO
// ======================================

document
.querySelector('.menorPreco')
.addEventListener('click', ordenarPorMenorPreco);


// ======================================
// CARGA INICIAL
// ======================================

mostrarDadosEmTela(produtos);