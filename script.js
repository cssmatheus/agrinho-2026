// ==========================================================================
// 1. GESTÃO DE DADOS (CONTEÚDO DINÂMICO)
// ==========================================================================

const dadosPilares = [
    {
        titulo: "Agricultura Regenerativa",
        descricao: "Práticas de manejo que recuperam a saúde do solo, aumentam a biodiversidade e promovem a resiliência climática de forma contínua."
    },
    {
        titulo: "Gestão Hídrica Inteligente",
        descricao: "Utilização de sensores IoT e inteligência artificial para otimização da irrigação, evitando desperdícios e preservando mananciais."
    },
    {
        titulo: "Carbono Neutro",
        descricao: "Implementação de sistemas integrados de lavoura-pecuária-floresta (ILPF) que neutralizam as emissões de gases estufa."
    }
];

const dadosTecnologias = [
    {
        id: "tech1",
        titulo: "Drones e Monitoramento Multiespectral",
        conteudo: "Sensores avançados que analisam a saúde da plantação folha por folha, reduzindo a aplicação de insumos químicos em até 40%."
    },
    {
        id: "tech2",
        titulo: "Tratores Autônomos a Biometano",
        conteudo: "Maquinários movidos pelo próprio combustível gerado a partir de resíduos orgânicos da fazenda, zerando a dependência de combustíveis fósseis."
    },
    {
        id: "tech3",
        titulo: "Rastreabilidade em Blockchain",
        conteudo: "Garantia transparente do campo à mesa do consumidor, atestando a origem sustentável e livre de desmatamento de cada lote colhido."
    }
];

// Renderizar os Pilares no Grid
function renderizarPilares() {
    const gridContainer = document.getElementById('grid-pilares');
    if (!gridContainer) return;

    gridContainer.innerHTML = dadosPilares.map(pilar => `
        <article class="card">
            <h3>${pilar.titulo}</h3>
            <p>${pilar.descricao}</p>
        </article>
    `).join('');
}

// Renderizar o Sistema de Acordeão (Expandables com ARIA)
function renderizarTecnologias() {
    const accordionContainer = document.querySelector('.accordion-container');
    if (!accordionContainer) return;

    accordionContainer.innerHTML = dadosTecnologias.map((tech, index) => `
        <div class="accordion-item">
            <button class="accordion-trigger" 
                    aria-expanded="false" 
                    aria-controls="${tech.id}-panel" 
                    id="${tech.id}-button">
                ${tech.titulo}
                <span class="icon" aria-hidden="true">+</span>
            </button>
            <div id="${tech.id}-panel" 
                 class="accordion-panel" 
                 role="region" 
                 aria-labelledby="${tech.id}-button">
                <p>${tech.conteudo}</p>
            </div>
        </div>
    `).join('');
    
    inicializarAcordeao();
}

// ==========================================================================
// 2. COMPONENTES INTERATIVOS (ACORDEÃO / ACCESSIBILITY COMPLIANT)
// ==========================================================================

function inicializarAcordeao() {
    const triggers = document.querySelectorAll('.accordion-trigger');
    
    triggers.forEach(trigger => {
        trigger.addEventListener('click', () => {
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
            const panel = document.getElementById(trigger.getAttribute('aria-controls'));
            const icon = trigger.querySelector('.icon');
            
            // Fecha todos os painéis antes de abrir o próximo (Opcional, bom para UX)
            document.querySelectorAll('.accordion-trigger').forEach(t => {
                t.setAttribute('aria-expanded', 'false');
                document.getElementById(t.getAttribute('aria-controls')).classList.remove('active');
                t.querySelector('.icon').textContent = '+';
            });

            if (!isExpanded) {
                trigger.setAttribute('aria-expanded', 'true');
                panel.classList.add('active');
                icon.textContent = '−';
            }
        });
    });
}

// ==========================================================================
// 3. ACESSIBILIDADE GLOBAL (FONTES E CONTRASTE)
// ==========================================================================

let tamanhoFonteAtual = 100; // Em porcentagem

function inicializarAcessibilidade() {
    const btnContrast = document.getElementById('btn-contrast');
    const btnIncrease = document.getElementById('btn-font-increase');
    const btnDecrease = document.getElementById('btn-font-decrease');

    // Modo de Alto Contraste
    btnContrast.addEventListener('click', () => {
        document.body.classList.toggle('high-contrast');
        const isContrast = document.body.classList.contains('high-contrast');
        localStorage.setItem('highContrast', isContrast);
    });

    // Persistência do contraste do usuário
    if (localStorage.getItem('highContrast') === 'true') {
        document.body.classList.add('high-contrast');
    }

    // Controle de Tamanho de Fonte Global
    btnIncrease.addEventListener('click', () => {
        if (tamanhoFonteAtual < 140) { // Limite máximo seguro por UX
            tamanhoFonteAtual += 10;
            document.documentElement.style.fontSize = `${tamanhoFonteAtual}%`;
        }
    });

    btnDecrease.addEventListener('click', () => {
        if (tamanhoFonteAtual > 80) { // Limite mínimo seguro por UX
            tamanhoFonteAtual -= 10;
            document.documentElement.style.fontSize = `${tamanhoFonteAtual}%`;
        }
    });
}

// ==========================================================================
// 4. CAMADA DE ANIMAÇÃO (SCROLL REVEAL VIA INTERSECTION OBSERVER)
// ==========================================================================

function inicializarScrollReveal() {
    const elementos = document.querySelectorAll('.scroll-reveal');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Anima apenas uma vez
            }
        });
    }, {
        threshold: 0.15 // Dispara quando 15% do elemento estiver visível
    });

    elementos.forEach(el => observer.observe(el));
}

// ==========================================================================
// INICIALIZAÇÃO GERAL
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    renderizarPilares();
    renderizarTecnologias();
    inicializarAcessibilidade();
    inicializarScrollReveal();
});