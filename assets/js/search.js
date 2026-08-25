/**
 * UCM HelpDesk - Global Search Algorithm & Exact Navigation
 */

const services = [
    // --- MATRÍCULA & INSCRIÇÃO (LIME #84cc16) ---
    {
        title: 'Inscrição & Matrícula',
        description: 'Procedimentos académicos e guia de admissão',
        category: 'Vida académica',
        url: 'pages/matricula.html#matricula',
        target: 'matricula',
        color: 'lime',
        hexColor: '#84cc16',
        icon: 'fa-pen-to-square',
        keywords: ['inscricao', 'matricula', 'secretaria', 'curso', 'admissao', 'ingresso', 'estudante', 'vaga']
    },
    {
        title: 'Procedimentos de Inscrição',
        description: 'Formulários e submissão online via Esura',
        category: 'Matrícula',
        url: 'pages/matricula.html#procedimentos-inscricao',
        target: 'procedimentos-inscricao',
        color: 'lime',
        hexColor: '#84cc16',
        icon: 'fa-list-check',
        keywords: ['inscricao', 'formulario', 'documentos', 'esura', 'online', 'passo a passo', 'secretaria']
    },
    {
        title: 'Documentos Necessários',
        description: 'BI autenticado, fotos, certificado 12ª e NUIT',
        category: 'Matrícula',
        url: 'pages/matricula.html#documentos-necessarios',
        target: 'documentos-necessarios',
        color: 'lime',
        hexColor: '#84cc16',
        icon: 'fa-file-lines',
        keywords: ['documentos', 'bi', 'fotografias', 'certificado', '12 classe', 'nuit', 'militar', 'declaracao', 'requisitos']
    },
    {
        title: 'Taxas Iniciais',
        description: 'Valores de inscrição, matrícula e primeira propina',
        category: 'Matrícula',
        url: 'pages/matricula.html#taxas-iniciais',
        target: 'taxas-iniciais',
        color: 'lime',
        hexColor: '#84cc16',
        icon: 'fa-coins',
        keywords: ['taxas', 'pagamento', 'matricula inicial', 'valor inicial', 'preco', 'custo', 'licenciatura']
    },

    // --- PROPINAS & PAGAMENTOS (BLUE #2563eb) ---
    {
        title: 'Propinas & Pagamentos',
        description: 'Métodos, regras, prazos e precário em vigor',
        category: 'Serviços financeiros',
        url: 'pages/pagamentos.html#pagamentos',
        target: 'pagamentos',
        color: 'blue',
        hexColor: '#2563eb',
        icon: 'fa-wallet',
        keywords: ['propinas', 'pagamento', 'mensalidades', 'multas', 'nib', 'banco', 'financeiro', 'contabilidade']
    },
    {
        title: 'Procedimentos Gerais de Pagamento',
        description: 'Regras de pagamento exclusivamente via NIB',
        category: 'Pagamentos',
        url: 'pages/pagamentos.html#procedimentos-pagamento',
        target: 'procedimentos-pagamento',
        color: 'blue',
        hexColor: '#2563eb',
        icon: 'fa-file-invoice-dollar',
        keywords: ['procedimentos', 'pagamento', 'nib', 'identificacao', 'regras pagamento', 'estudante']
    },
    {
        title: 'Métodos de Pagamento',
        description: 'Transferência Millennium BIM e SMART IZI',
        category: 'Pagamentos',
        url: 'pages/pagamentos.html#metodos-pagamento',
        target: 'metodos-pagamento',
        color: 'blue',
        hexColor: '#2563eb',
        icon: 'fa-credit-card',
        keywords: ['pagamento', 'transferencia', 'banco', 'digital', 'millennium bim', 'smart izi', 'app', 'comprovativo']
    },
    {
        title: 'Prazos de Pagamento',
        description: 'Vencimento até ao dia 10 de cada mês',
        category: 'Pagamentos',
        url: 'pages/pagamentos.html#prazos-multas',
        target: 'prazos-multas',
        color: 'blue',
        hexColor: '#2563eb',
        icon: 'fa-calendar-days',
        keywords: ['prazo', 'prestacao', 'vencimento', 'dia 10', 'datas', 'limite pagamento']
    },
    {
        title: 'Multa por Pagamento em Atraso',
        description: 'Taxa de 20% sobre prestações fora do prazo',
        category: 'Pagamentos',
        url: 'pages/pagamentos.html#multa-atraso',
        target: 'multa-atraso',
        color: 'blue',
        hexColor: '#2563eb',
        icon: 'fa-triangle-exclamation',
        keywords: ['multa', 'atraso', 'encargo', 'prestacao', 'vinte por cento', '20%', 'acumulacao']
    },
    {
        title: 'Preçário e Mensalidades',
        description: 'Tabela de mensalidades diurno e noturno',
        category: 'Serviços financeiros',
        url: 'pages/pagamentos.html#mensalidades',
        target: 'mensalidades',
        color: 'blue',
        hexColor: '#2563eb',
        icon: 'fa-money-bill-wave',
        keywords: ['mensalidade', 'propina', 'precario', 'licenciatura', 'diurno', 'noturno', 'valores', 'precos']
    },
    {
        title: 'Modalidade Mensal',
        description: 'Pagamento em 10 prestações no ano lectivo',
        category: 'Mensalidades',
        url: 'pages/pagamentos.html#modalidade-mensal',
        target: 'modalidade-mensal',
        color: 'blue',
        hexColor: '#2563eb',
        icon: 'fa-calendar',
        keywords: ['mensal', 'dez prestacoes', '10 prestacoes', 'diurno', 'noturno', 'propina mensal']
    },
    {
        title: 'Modalidade Trimestral',
        description: 'Pagamento em 4 prestações no ano lectivo',
        category: 'Mensalidades',
        url: 'pages/pagamentos.html#modalidade-trimestral',
        target: 'modalidade-trimestral',
        color: 'blue',
        hexColor: '#2563eb',
        icon: 'fa-calendar',
        keywords: ['trimestral', 'quatro prestacoes', '4 prestacoes', 'trimestre', 'propina trimestral']
    },
    {
        title: 'Modalidade Semestral',
        description: 'Pagamento em 2 prestações no ano lectivo',
        category: 'Mensalidades',
        url: 'pages/pagamentos.html#modalidade-semestral',
        target: 'modalidade-semestral',
        color: 'blue',
        hexColor: '#2563eb',
        icon: 'fa-calendar',
        keywords: ['semestral', 'duas prestacoes', '2 prestacoes', 'semestre', 'propina semestral']
    },
    {
        title: 'Modalidade Anual',
        description: 'Pagamento integral da propina anual',
        category: 'Mensalidades',
        url: 'pages/pagamentos.html#modalidade-anual',
        target: 'modalidade-anual',
        color: 'blue',
        hexColor: '#2563eb',
        icon: 'fa-calendar',
        keywords: ['anual', 'uma prestacao', '1 prestacao', 'integral', 'total anual']
    },

    // --- TESTES & EXAMES (ORANGE #f97316) ---
    {
        title: 'Testes & Exames',
        description: 'Procedimentos e regulamento de avaliações',
        category: 'Avaliação',
        url: 'pages/test.html#testes-exames',
        target: 'testes-exames',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-clipboard-check',
        keywords: ['testes', 'exames', 'avaliacao', 'frequencia', 'semestre', 'calendario']
    },
    {
        title: 'Realização de Testes',
        description: 'Calendário, regras de realização e semanas de teste',
        category: 'Avaliação',
        url: 'pages/test.html#realizacao-testes',
        target: 'realizacao-testes',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-file-pen',
        keywords: ['teste', 'avaliacao', 'semana aulas', 'realizacao', 'sala', 'frequencia']
    },
    {
        title: 'Perda de Teste',
        description: 'Procedimento e justificação em caso de falta',
        category: 'Avaliação',
        url: 'pages/test.html#perda-teste',
        target: 'perda-teste',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-circle-exclamation',
        keywords: ['perda de teste', 'perda teste', 'falta', 'ausencia', 'justificacao', 'atestado', 'perdi teste']
    },
    {
        title: 'Exames Finais',
        description: 'Regras dos exames de fim de semestre e média',
        category: 'Avaliação',
        url: 'pages/test.html#exames-finais',
        target: 'exames-finais',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-graduation-cap',
        keywords: ['exame final', 'exames finais', 'semestre', 'media', 'aprovacao', 'dispensa']
    },
    {
        title: 'Exclusão da Cadeira',
        description: 'Critérios de exclusão e repetição de disciplina',
        category: 'Avaliação',
        url: 'pages/test.html#exclusao-cadeira',
        target: 'exclusao-cadeira',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-ban',
        keywords: ['exclusao', 'cadeira', 'disciplina', 'reprovacao', 'chumbar', 'excluido']
    },
    {
        title: 'Fraude Académica',
        description: 'Integridade académica, plágio e penalizações',
        category: 'Avaliação',
        url: 'pages/test.html#fraude-academica',
        target: 'fraude-academica',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-shield-halved',
        keywords: ['fraude', 'cabulas', 'plagio', 'copia', 'penalizacao', 'disciplinar']
    },
    {
        title: 'Recorrência e Revisão',
        description: 'Exames de recurso, revisão de nota e recorreção',
        category: 'Avaliação',
        url: 'pages/test.html#recorrencia-revisao',
        target: 'recorrencia-revisao',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-rotate',
        keywords: ['recorrencia', 'revisao', 'recorrecao', 'recurso', 'reclamacao nota']
    },
    {
        title: 'Transição de Ano',
        description: 'Condições e créditos para transitar de ano lectivo',
        category: 'Avaliação',
        url: 'pages/test.html#transicao-ano',
        target: 'transicao-ano',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-arrow-right',
        keywords: ['transicao', 'ano lectivo', 'passar de ano', 'cadeiras atraso', 'creditos']
    },
    {
        title: 'Taxas de Avaliação',
        description: 'Tabela de taxas para exames, recursos e revisões',
        category: 'Taxas de avaliação',
        url: 'pages/test.html#taxas-avaliacao',
        target: 'taxas-avaliacao',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-coins',
        keywords: ['taxas avaliacao', 'taxas exame', 'precos exames', 'valores avaliacao']
    },
    {
        title: 'Exame de Recorrência',
        description: 'Taxa para realização de exame de recurso',
        category: 'Taxas de avaliação',
        url: 'pages/test.html#exame-recorrencia',
        target: 'exame-recorrencia',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-coins',
        keywords: ['exame recorrencia', 'taxa recorrencia', 'recurso preco', 'pagar recurso']
    },
    {
        title: 'Exame Especial',
        description: 'Taxa para pedido e realização de exame especial',
        category: 'Taxas de avaliação',
        url: 'pages/test.html#exame-especial',
        target: 'exame-especial',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-coins',
        keywords: ['exame especial', 'taxa exame especial', 'epoca especial']
    },
    {
        title: 'Teste Extraordinário',
        description: 'Taxa aplicável por perda de teste normal',
        category: 'Taxas de avaliação',
        url: 'pages/test.html#teste-extraordinario',
        target: 'teste-extraordinario',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-coins',
        keywords: ['teste extraordinario', 'teste perdido', 'taxa teste extraordinario', 'falta teste']
    },
    {
        title: 'Recorreção de Exames',
        description: 'Taxa para pedido de recorreção de prova',
        category: 'Taxas de avaliação',
        url: 'pages/test.html#recorrecao-exames',
        target: 'recorrecao-exames',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-coins',
        keywords: ['recorrecao exames', 'revisao prova', 'reclamacao nota', 'taxa recorrecao']
    },
    {
        title: 'Exame Extraordinário',
        description: 'Taxas para exame extraordinário (Licenciatura / Mestrado)',
        category: 'Taxas de avaliação',
        url: 'pages/test.html#exame-extraordinario',
        target: 'exame-extraordinario',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-coins',
        keywords: ['exame extraordinario', 'taxa extraordinario']
    },
    {
        title: 'Exame de Melhoria de Notas',
        description: 'Taxa para realização de exame de melhoria',
        category: 'Taxas de avaliação',
        url: 'pages/test.html#exame-melhoria-notas',
        target: 'exame-melhoria-notas',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-coins',
        keywords: ['melhoria notas', 'exame melhoria', 'subir nota', 'taxa melhoria']
    },
    {
        title: 'Repetição de Disciplina',
        description: 'Taxa para repetição de cadeira ou módulo',
        category: 'Taxas de avaliação',
        url: 'pages/test.html#repeticao-disciplina',
        target: 'repeticao-disciplina',
        color: 'orange',
        hexColor: '#f97316',
        icon: 'fa-coins',
        keywords: ['repeticao disciplina', 'repetir cadeira', 'modulo', 'fazer cadeira']
    },

    // --- PROJECTOS & MONOGRAFIAS (VIOLET #8b5cf6) ---
    {
        title: 'Projectos & Monografias',
        description: 'Elaboração, supervisão e orientações de pesquisa',
        category: 'Projectos e monografias',
        url: 'pages/projectos.html#projecto',
        target: 'projecto',
        color: 'violet',
        hexColor: '#8b5cf6',
        icon: 'fa-lightbulb',
        keywords: ['projecto', 'monografia', 'pesquisa', 'supervisor', 'orientador', 'trabalho final', 'defesa']
    },
    {
        title: 'Como Funciona o Projecto',
        description: 'Submissão no 4º ano e atribuição de supervisor',
        category: 'Projectos e monografias',
        url: 'pages/projectos.html#como-funciona-projecto',
        target: 'como-funciona-projecto',
        color: 'violet',
        hexColor: '#8b5cf6',
        icon: 'fa-circle-question',
        keywords: ['como funciona', 'fases projecto', 'supervisor', '4 ano', 'proposta pesquisa']
    },
    {
        title: 'Duração da Monografia',
        description: 'Prazo regulamentar de 6 meses para elaboração',
        category: 'Projectos e monografias',
        url: 'pages/projectos.html#duracao-monografia',
        target: 'duracao-monografia',
        color: 'violet',
        hexColor: '#8b5cf6',
        icon: 'fa-clock',
        keywords: ['monografia duracao', 'prazo monografia', 'seis meses', 'tempo entrega', 'pesquisa']
    },
    {
        title: 'Submissão de Monografia',
        description: 'Taxas de submissão para Licenciatura e Mestrado',
        category: 'Projectos e monografias',
        url: 'pages/projectos.html#submissao-monografia',
        target: 'submissao-monografia',
        color: 'violet',
        hexColor: '#8b5cf6',
        icon: 'fa-file-arrow-up',
        keywords: ['submissao de monografia', 'submissao monografia', 'submeter monografia', 'entrega monografia', 'taxas submissao', 'defesa']
    },
    {
        title: 'Atraso na Entrega da Monografia',
        description: 'Multa aplicável por submissão fora do prazo',
        category: 'Projectos e monografias',
        url: 'pages/projectos.html#multa-submissao',
        target: 'multa-submissao',
        color: 'violet',
        hexColor: '#8b5cf6',
        icon: 'fa-triangle-exclamation',
        keywords: ['multa monografia', 'atraso entrega', 'submissao fora prazo', 'multa submissao']
    },

    // --- DOCUMENTOS ACADÉMICOS / OUTROS SERVIÇOS (OLIVE #849400) ---
    {
        title: 'Documentos Académicos & Taxas',
        description: 'Emissão de certificados, declarações e diplomas',
        category: 'Documentos académicos',
        url: 'pages/outros.html#outros-servicos',
        target: 'outros-servicos',
        color: 'olive',
        hexColor: '#849400',
        icon: 'fa-folder-open',
        keywords: ['documentos', 'secretaria', 'certificados', 'declaracoes', 'taxas gerais', 'secretaria geral']
    },
    {
        title: 'Tabela Geral de Preços',
        description: 'Valores oficiais de certidões, declarações e diplomas',
        category: 'Documentos académicos',
        url: 'pages/outros.html#tabela-precos',
        target: 'tabela-precos',
        color: 'olive',
        hexColor: '#849400',
        icon: 'fa-tags',
        keywords: ['tabela precos', 'taxas documentos', 'custos secretaria', 'valores certificados']
    },
    {
        title: 'Pedido de Cartão de Estudante (2ª Via)',
        description: 'Emissão de segunda via do cartão universitário',
        category: 'Documentos académicos',
        url: 'pages/outros.html#cartao-estudante',
        target: 'cartao-estudante',
        color: 'olive',
        hexColor: '#849400',
        icon: 'fa-id-card',
        keywords: ['cartao estudante', 'segunda via cartao', 'identificacao estudante', 'perdi cartao', '2 via cartao']
    },
    {
        title: 'Declaração Simples',
        description: 'Emissão de declaração de frequência e matrícula',
        category: 'Documentos académicos',
        url: 'pages/outros.html#declaracao-simples',
        target: 'declaracao-simples',
        color: 'olive',
        hexColor: '#849400',
        icon: 'fa-file-lines',
        keywords: ['declaracao simples', 'declaracao frequencia', 'declaracao matricula', 'comprovativo estudo']
    },
    {
        title: 'Declaração de Notas',
        description: 'Emissão de declaração com histórico de notas',
        category: 'Documentos académicos',
        url: 'pages/outros.html#declaracao-notas',
        target: 'declaracao-notas',
        color: 'olive',
        hexColor: '#849400',
        icon: 'fa-file-lines',
        keywords: ['declaracao de notas', 'declaracao notas', 'historico notas', 'aproveitamento escolar']
    },
    {
        title: 'Certificado Normal',
        description: 'Emissão de certificado em até 15 dias úteis',
        category: 'Documentos académicos',
        url: 'pages/outros.html#certificado-normal',
        target: 'certificado-normal',
        color: 'olive',
        hexColor: '#849400',
        icon: 'fa-certificate',
        keywords: ['certificado normal', 'certificado conclusao', 'quinze dias', '15 dias uteis', 'diploma']
    },
    {
        title: 'Certificado 2ª Via',
        description: 'Emissão de 2ª via de certificado de curso',
        category: 'Documentos académicos',
        url: 'pages/outros.html#certificado-segunda-via',
        target: 'certificado-segunda-via',
        color: 'olive',
        hexColor: '#849400',
        icon: 'fa-certificate',
        keywords: ['certificado segunda via', 'certificado 2 via', 'duplicado certificado']
    },
    {
        title: 'Certificado Urgente',
        description: 'Emissão prioritária de certificado em até 5 dias úteis',
        category: 'Documentos académicos',
        url: 'pages/outros.html#certificado-urgente',
        target: 'certificado-urgente',
        color: 'olive',
        hexColor: '#849400',
        icon: 'fa-certificate',
        keywords: ['certificado urgente', 'certificado rapido', 'urgencia cinco dias', '5 dias uteis']
    },
    {
        title: 'Diploma Normal',
        description: 'Emissão oficial de diploma de curso',
        category: 'Documentos académicos',
        url: 'pages/outros.html#diploma-normal',
        target: 'diploma-normal',
        color: 'olive',
        hexColor: '#849400',
        icon: 'fa-scroll',
        keywords: ['diploma normal', 'diploma curso', 'graduacao', 'titulo academico']
    },
    {
        title: 'Taxa de Canudo',
        description: 'Emissão e entrega de canudo de graduação',
        category: 'Documentos académicos',
        url: 'pages/outros.html#taxa-canudo',
        target: 'taxa-canudo',
        color: 'olive',
        hexColor: '#849400',
        icon: 'fa-scroll',
        keywords: ['taxa de canudo', 'taxa canudo', 'canudo graduacao', 'cerimonia final']
    }
];

// DOM Elements
const searchForm = document.querySelector('#service-search');
const searchInput = document.querySelector('#service-search-input');
const searchResults = document.querySelector('#service-search-results');
let activeResultIndex = -1;

/**
 * Universal text normalization: lowercase, strip accents, punctuation and excess whitespace.
 */
function normalize(value) {
    if (!value) return '';
    return value
        .toString()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
}

/**
 * Calculates search relevance score for a given service and query.
 */
function calculateScore(service, rawQuery) {
    const query = normalize(rawQuery);
    if (!query) return 0;

    const title = normalize(service.title);
    const keywordsStr = Array.isArray(service.keywords) ? service.keywords.join(' ') : (service.keywords || '');
    const keywords = normalize(keywordsStr);
    const desc = normalize(service.description);
    const category = normalize(service.category);
    const fullText = `${title} ${keywords} ${desc} ${category}`;

    let score = 0;

    // 1. Exact match in title
    if (title === query) {
        score += 200;
    }
    // 2. Title starts with full query
    else if (title.startsWith(query)) {
        score += 120;
    }
    // 3. Title contains full query
    else if (title.includes(query)) {
        score += 80;
    }

    // 4. Keywords or Description contain full query
    if (keywords.includes(query)) {
        score += 60;
    }
    if (desc.includes(query)) {
        score += 30;
    }
    if (category.includes(query)) {
        score += 20;
    }

    // 5. Multi-term analysis
    const terms = query.split(/\s+/).filter(t => t.length > 0);
    if (terms.length > 1) {
        const allInTitle = terms.every(t => title.includes(t));
        const allInFull = terms.every(t => fullText.includes(t));

        if (allInTitle) {
            score += 70;
        } else if (allInFull) {
            score += 45;
        }
    }

    // 6. Term-by-term scoring
    terms.forEach(term => {
        if (title.startsWith(term)) {
            score += 25;
        } else if (title.includes(term)) {
            score += 15;
        }

        if (keywords.includes(term)) {
            score += 10;
        }
        if (desc.includes(term)) {
            score += 5;
        }
        if (category.includes(term)) {
            score += 3;
        }
    });

    return score;
}

/**
 * Renders matching search results in the dropdown.
 */
function renderResults(rawQuery) {
    if (!searchResults || !searchInput) return;

    const cleanQuery = rawQuery.trim();
    if (!cleanQuery) {
        searchResults.innerHTML = '';
        searchResults.classList.add('hidden');
        searchInput.setAttribute('aria-expanded', 'false');
        activeResultIndex = -1;
        return;
    }

    const scoredResults = services
        .map(service => ({
            service,
            score: calculateScore(service, cleanQuery)
        }))
        .filter(item => item.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 8);

    if (scoredResults.length === 0) {
        searchResults.innerHTML = `
            <div class="service-empty">
                <i class="fa-solid fa-circle-question text-slate-400" aria-hidden="true"></i>
                <span>Nenhum serviço encontrado</span>
            </div>
        `;
    } else {
        searchResults.innerHTML = scoredResults.map(({ service }, index) => `
            <a href="${service.url}" class="service-result service-result-${service.color}" role="option" data-index="${index}" id="search-res-${index}">
                <span class="service-result-icon">
                    <i class="fa-solid ${service.icon}" aria-hidden="true"></i>
                </span>
                <span class="service-result-copy">
                    <strong>${service.title}</strong>
                    <span>${service.category} · ${service.description}</span>
                </span>
                <i class="fa-solid fa-chevron-right service-result-arrow" aria-hidden="true"></i>
            </a>
        `).join('');
    }

    searchResults.classList.remove('hidden');
    searchInput.setAttribute('aria-expanded', 'true');
    activeResultIndex = -1;
}

/**
 * Updates visual active state for keyboard navigation.
 */
function updateActiveResult(resultLinks) {
    resultLinks.forEach((link, idx) => {
        if (idx === activeResultIndex) {
            link.classList.add('is-active');
            link.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
            searchInput.setAttribute('aria-activedescendant', link.id);
        } else {
            link.classList.remove('is-active');
        }
    });
}

// Event Listeners
if (searchInput && searchResults && searchForm) {
    searchInput.addEventListener('input', e => renderResults(e.target.value));

    searchInput.addEventListener('keydown', e => {
        const resultLinks = [...searchResults.querySelectorAll('.service-result')];
        if (!resultLinks.length) return;

        if (e.key === 'Escape') {
            searchResults.classList.add('hidden');
            searchInput.setAttribute('aria-expanded', 'false');
            activeResultIndex = -1;
        } else if (e.key === 'ArrowDown') {
            e.preventDefault();
            activeResultIndex = (activeResultIndex + 1) % resultLinks.length;
            updateActiveResult(resultLinks);
        } else if (e.key === 'ArrowUp') {
            e.preventDefault();
            activeResultIndex = (activeResultIndex - 1 + resultLinks.length) % resultLinks.length;
            updateActiveResult(resultLinks);
        } else if (e.key === 'Enter') {
            e.preventDefault();
            if (activeResultIndex >= 0 && activeResultIndex < resultLinks.length) {
                resultLinks[activeResultIndex].click();
            } else if (resultLinks.length > 0) {
                resultLinks[0].click();
            }
        }
    });

    searchForm.addEventListener('submit', e => {
        e.preventDefault();
        const resultLinks = [...searchResults.querySelectorAll('.service-result')];
        if (resultLinks.length > 0) {
            const targetIndex = activeResultIndex >= 0 ? activeResultIndex : 0;
            resultLinks[targetIndex].click();
        }
    });

    document.addEventListener('click', e => {
        if (!searchForm.contains(e.target)) {
            searchResults.classList.add('hidden');
            searchInput.setAttribute('aria-expanded', 'false');
            activeResultIndex = -1;
        }
    });
}