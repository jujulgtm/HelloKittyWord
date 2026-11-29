// Cadastro dos seis personagens. Edite os textos aqui.
// Cada chave (ex.: hello-kitty) identifica o personagem na URL.
const personagens = {
    "hello-kitty": {
        "nome": "Hello Kitty",
        "chamada": "Você sabia que ela sonha em ser poeta?",
        "descricao": "Hello Kitty sonha em se tornar pianista ou poeta. A música e as palavras também fazem parte do seu universo.",
        "fatos": [
            [
                "Cinco maçãs de altura",
                "Sua altura equivale a cinco maçãs, e seu peso, a três."
            ],
            [
                "Uma londrina de laço",
                "Na história da personagem, ela nasceu nos arredores de Londres, na Inglaterra."
            ]
        ],
        "fonte": "https://www.sanrio.com/blogs/sanrio/sanrio-friend-of-the-month-hello-kitty-1"
    },
    "my-melody": {
        "nome": "My Melody",
        "chamada": "Você sabia que ela adora fazer biscoitos?",
        "descricao": "My Melody é uma coelhinha gentil e sincera que nasceu na floresta de Mariland. Ela adora preparar biscoitos com a mãe.",
        "fatos": [
            [
                "Um capuz especial",
                "Seu capuz característico foi feito pela avó especialmente para ela."
            ],
            [
                "Um doce favorito",
                "Seu doce preferido é bolo de amêndoas, que ela gosta de compartilhar com seu amigo Flat."
            ]
        ],
        "fonte": "https://www.sanrio.com/blogs/sanrio/sanrio-friend-of-the-month-my-melody"
    },
    "kuromi": {
        "nome": "Kuromi",
        "chamada": "Você sabia que ela tem um lado romântico?",
        "descricao": "Kuromi adora travessuras e se considera rival de My Melody. Apesar do visual ousado, tem um lado delicado.",
        "fatos": [
            [
                "Um diário secreto",
                "Ela gosta de escrever em seu diário e de ler romances."
            ],
            [
                "A cor preferida",
                "Preto é sua cor favorita. Ela também gosta de cozinhar."
            ]
        ],
        "fonte": "https://www.sanrio.com/blogs/sanrio/friend-of-the-month-kuromi"
    },
    "cinnamoroll": {
        "nome": "Cinnamoroll",
        "chamada": "Você sabia que ele consegue voar?",
        "descricao": "Cinnamoroll é um cachorrinho tímido e amigável. Ele é o mascote oficial do Café Cinnamon e faz sucesso com os clientes.",
        "fatos": [
            [
                "Orelhas que voam",
                "Ele consegue voar batendo suas grandes orelhas."
            ],
            [
                "Uma cauda de canela",
                "Sua cauda enrolada lembra um pãozinho de canela."
            ]
        ],
        "fonte": "https://www.sanrio.com/blogs/sanrio/sanrio-friend-of-the-month-cinnamoroll"
    },
    "pompompurin": {
        "nome": "Pompompurin",
        "chamada": "Você sabia que ele adora tirar cochilos?",
        "descricao": "Pompompurin é um golden retriever tranquilo e sociável, conhecido por sua boina marrom e por fazer amigos com facilidade.",
        "fatos": [
            [
                "O doce da mamãe",
                "Ele adora leite e o pudim de caramelo preparado por sua mãe."
            ],
            [
                "Uma coleção curiosa",
                "Seu passatempo é colecionar sapatos. Seu aniversário é em 16 de abril."
            ]
        ],
        "fonte": "https://www.sanrio.com/blogs/sanrio/sanrio-friend-of-the-month-pompompurin"
    },
    "badtz-maru": {
        "nome": "Badtz-Maru",
        "chamada": "Você sabia que ele tem um jacaré de estimação?",
        "descricao": "Badtz-Maru é um pinguim travesso que mora em Gorgeoustown com seus pais e sonha em alcançar grandes coisas quando crescer.",
        "fatos": [
            [
                "Um amigo diferente",
                "Seu jacaré de estimação se chama Pochi, e os dois costumam passear juntos."
            ],
            [
                "Uma data divertida",
                "Seu aniversário é em 1º de abril, conhecido como Dia da Mentira."
            ]
        ],
        "fonte": "https://www.sanrio.com/blogs/sanrio/sanrio-friend-of-the-month-badtz-maru"
    }
};

// Monta os seis cards na página de personagens.
const lista = document.querySelector('#lista-personagens');

if (lista) {
    for (const [id, personagem] of Object.entries(personagens)) {
        const card = document.createElement('article');
        card.className = 'card-personagem';
        card.innerHTML = `
            <img src="assets/imagens/${id}.png" alt="${personagem.nome}">
            <h2>${personagem.nome}</h2>
            <a class="botao botao-card" href="curiosidades.html?id=${id}"
               aria-label="Conhecer ${personagem.nome}">Conhecer</a>
        `;
        lista.appendChild(card);
    }
}

// A mesma página de curiosidades serve para todos os personagens.
const detalhes = document.querySelector('#detalhes');

if (detalhes) {
    // Exemplo: curiosidades.html?id=kuromi -> id recebe "kuromi".
    const id = new URLSearchParams(window.location.search).get('id');

    // Só aceita os seis identificadores cadastrados.
    if (Object.hasOwn(personagens, id)) {
        const personagem = personagens[id];
        document.title = `${personagem.nome} | Universo Hello Kitty`;

        document.querySelector('#nome-personagem').textContent = personagem.nome;
        document.querySelector('#chamada').textContent = personagem.chamada;
        document.querySelector('#descricao').textContent = personagem.descricao;

        const imagem = document.querySelector('#imagem-detalhe');
        imagem.src = `assets/imagens/${id}-detalhe.png`;
        imagem.alt = `Ilustração de ${personagem.nome}`;

        const fatos = document.querySelector('#fatos');
        for (const [indice, [titulo, texto]] of personagem.fatos.entries()) {
            const card = document.createElement('article');
            card.className = 'card-fato';
            card.innerHTML = `
                <img class="icone-fato" src="assets/imagens/${id}-icone-${indice + 1}.png" alt="">
                <div><h3>${titulo}</h3><p>${texto}</p></div>
            `;
            fatos.appendChild(card);
        }
        detalhes.hidden = false;
    } else {
        document.querySelector('#nao-encontrado').hidden = false;
    }
}
