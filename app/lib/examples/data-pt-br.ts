import type { ProfessionResumeDataset } from './types';

export const PROFESSION_SEEDS_PT_BR: ProfessionResumeDataset = {
  softwareEngineer: {
    personalDetails: { firstName: 'Juliana', lastName: 'Costa', jobTitle: 'Engenheira de Software' },
    contactInformation: {
      email: 'juliana.costa@example.com',
      phone: '(11) 98765-4321',
      location: 'São Paulo, SP',
      linkedin: 'juliana-costa',
      github: 'julianacosta',
    },
    summary:
      'Engenheira de software com seis anos de experiência no desenvolvimento de aplicações web e APIs para e-commerce e meios de pagamento. Foco em serviços confiáveis em TypeScript, interfaces rápidas e revisões de código claras.',
    employmentHistory: [
      {
        position: 'Engenheira de Software',
        company: 'Carrinho Certo',
        location: 'São Paulo, SP',
        startDate: '2022-03',
        current: true,
        bullets: [
          'Desenvolvi a API de checkout em TypeScript e Node.js, processando 40 mil pedidos por dia com 99,95% de disponibilidade.',
          'Reduzi em 35% o tempo de carregamento das páginas de produto com renderização no servidor e cache em Redis.',
          'Oriento duas pessoas desenvolvedoras júnior e reviso mais de 15 pull requests por semana.',
        ],
      },
      {
        position: 'Desenvolvedora de Software',
        company: 'PagFácil',
        location: 'Campinas, SP',
        startDate: '2019-06',
        endDate: '2022-02',
        bullets: [
          'Criei funcionalidades em React para o painel de lojistas utilizado diariamente por 8 mil pequenas empresas.',
          'Elevei a cobertura de testes automatizados de 45% para 80%, reduzindo pela metade os erros em produção.',
          'Automatizei relatórios mensais de faturamento, poupando dois dias de trabalho por mês à equipe financeira.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Ciência da Computação',
        institution: 'Universidade Estadual do Vale',
        startDate: '2015-02',
        endDate: '2019-12',
      },
    ],
    skills: [
      { name: 'TypeScript', level: 'Expert' },
      { name: 'React', level: 'Advanced' },
      { name: 'Node.js', level: 'Advanced' },
      { name: 'PostgreSQL', level: 'Advanced' },
      { name: 'AWS', level: 'Intermediate' },
      { name: 'Docker', level: 'Intermediate' },
    ],
    languages: [
      { language: 'Português', proficiency: 'Native' },
      { language: 'Inglês', proficiency: 'Fluent' },
    ],
  },

  productManager: {
    personalDetails: { firstName: 'Rafael', lastName: 'Mendes', jobTitle: 'Product Manager' },
    contactInformation: {
      email: 'rafael.mendes@example.com',
      phone: '(11) 98412-3309',
      location: 'São Paulo, SP',
      linkedin: 'rafaelmendes-pm',
    },
    summary:
      'Product Manager com cinco anos de experiência liderando squads de onboarding, cobrança e fluxos B2B SaaS. Conecta pesquisa com usuários e dados de funil para priorizar entregas que elevam ativação e retenção.',
    employmentHistory: [
      {
        position: 'Product Manager',
        company: 'Norte Digital',
        location: 'São Paulo, SP',
        startDate: '2022-05',
        current: true,
        bullets: [
          'Redesenhei o onboarding self-service junto a design e engenharia, elevando a ativação em 14 dias de 29% para 44%.',
          'Lancei planos de equipe por uso que geraram R$ 4,8 milhões em receita recorrente adicional em nove meses.',
          'Conduzi mais de 45 entrevistas de discovery e alinhei OKRs trimestrais entre duas squads.',
        ],
      },
      {
        position: 'Analista de Produto',
        company: 'Porto Cloud',
        location: 'Curitiba, PR',
        startDate: '2020-01',
        endDate: '2022-04',
        bullets: [
          'Gerenciei o backlog de relatórios para 12 mil contas ativas, reduzindo chamados de suporte em 38%.',
          'Estruturei testes A/B e consultas SQL para priorizar hipóteses de maior retorno no roadmap.',
          'Produzi notas de lançamento e materiais de capacitação com os times comercial e de sucesso do cliente.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Administração de Empresas',
        institution: 'Universidade Federal do Paraná',
        startDate: '2015-02',
        endDate: '2019-12',
      },
    ],
    skills: [
      { name: 'Estratégia de Produto', level: 'Expert' },
      { name: 'Product Discovery', level: 'Advanced' },
      { name: 'SQL e Métricas de Funil', level: 'Advanced' },
      { name: 'Priorização de Roadmap', level: 'Expert' },
      { name: 'Testes A/B', level: 'Advanced' },
      { name: 'Jira e Linear', level: 'Advanced' },
    ],
    languages: [
      { language: 'Português', proficiency: 'Native' },
      { language: 'Inglês', proficiency: 'Fluent' },
    ],
  },

  dataAnalyst: {
    personalDetails: { firstName: 'Camila', lastName: 'Nogueira', jobTitle: 'Analista de Dados' },
    contactInformation: {
      email: 'camila.nogueira@example.com',
      phone: '(11) 97621-8840',
      location: 'São Paulo, SP',
      linkedin: 'camilanogueira-dados',
    },
    summary:
      'Analista de dados com quatro anos de experiência transformando dados de produto, marketing e receita em painéis claros e recomendações executivas. Domínio de SQL, Python e Power BI.',
    employmentHistory: [
      {
        position: 'Analista de Dados Pleno',
        company: 'Varejo Vivo',
        location: 'São Paulo, SP',
        startDate: '2022-08',
        current: true,
        bullets: [
          'Construí painéis executivos em Power BI e SQL acompanhando aquisição, retenção e margem em seis canais.',
          'Identifiquei um gargalo no checkout cuja correção recuperou R$ 1,2 milhão em receita anual.',
          'Automatizei relatórios semanais em Python, economizando 12 horas semanais de trabalho manual.',
        ],
      },
      {
        position: 'Analista de BI Júnior',
        company: 'Grupo Sul Varejo',
        location: 'Porto Alegre, RS',
        startDate: '2020-07',
        endDate: '2022-07',
        bullets: [
          'Mantive visões SQL padronizadas para 140 lojas, elevando a acurácia de previsão de demanda em 11%.',
          'Avaliei o retorno de campanhas sazonais para orientar um orçamento trimestral de marketing.',
          'Conciliei tabelas de pedidos e estornos com a equipe financeira alcançando 99,9% de consistência.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Estatística',
        institution: 'Universidade Federal do Rio Grande do Sul',
        startDate: '2016-03',
        endDate: '2020-07',
      },
    ],
    skills: [
      { name: 'SQL', level: 'Expert' },
      { name: 'Python', level: 'Advanced' },
      { name: 'Power BI', level: 'Advanced' },
      { name: 'Tableau', level: 'Advanced' },
      { name: 'Excel Avançado', level: 'Expert' },
      { name: 'Análise Estatística', level: 'Advanced' },
    ],
    languages: [
      { language: 'Português', proficiency: 'Native' },
      { language: 'Inglês', proficiency: 'Fluent' },
    ],
  },

  uxDesigner: {
    personalDetails: { firstName: 'Beatriz', lastName: 'Ferreira', jobTitle: 'Designer UX/UI' },
    contactInformation: {
      email: 'beatriz.ferreira@example.com',
      phone: '(21) 99123-4510',
      location: 'Rio de Janeiro, RJ',
      linkedin: 'beatrizferreira-ux',
    },
    summary:
      'Designer UX/UI com cinco anos de experiência desenhando produtos web e mobile da pesquisa ao design system em Figma. Une testes de usabilidade e hierarquia visual clara para simplificar fluxos complexos.',
    employmentHistory: [
      {
        position: 'Product Designer Sênior',
        company: 'VidaClara Saúde',
        location: 'Rio de Janeiro, RJ',
        startDate: '2022-04',
        current: true,
        bullets: [
          'Redesenhei o fluxo de agendamento mobile e desktop, aumentando a taxa de conclusão em 26%.',
          'Documentei um design system com 90 componentes no Figma adotado por três squads de produto.',
          'Conduzi testes moderados quinzenais com mais de 60 pacientes e recepcionistas de clínicas.',
        ],
      },
      {
        position: 'Designer UX/UI',
        company: 'Estúdio Farol',
        location: 'Rio de Janeiro, RJ',
        startDate: '2019-09',
        endDate: '2022-03',
        bullets: [
          'Entreguei fluxos completos, protótipos interativos e especificações de handoff para 10 clientes SaaS.',
          'Aprimorei contraste WCAG AA e navegação por teclado em aplicações web de clientes.',
          'Reduzi em 40% os ajustes de QA visual durante sprints em parceria com o time de front-end.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Design Digital',
        institution: 'Pontifícia Universidade do Litoral',
        startDate: '2015-02',
        endDate: '2019-07',
      },
    ],
    skills: [
      { name: 'Figma', level: 'Expert' },
      { name: 'Pesquisa com Usuários', level: 'Advanced' },
      { name: 'Design Systems', level: 'Expert' },
      { name: 'Prototipação Interativa', level: 'Advanced' },
      { name: 'Acessibilidade (WCAG)', level: 'Advanced' },
      { name: 'Arquitetura de Informação', level: 'Advanced' },
    ],
    languages: [
      { language: 'Português', proficiency: 'Native' },
      { language: 'Inglês', proficiency: 'Fluent' },
    ],
  },

  graphicDesigner: {
    personalDetails: { firstName: 'Lucas', lastName: 'Almeida', jobTitle: 'Designer Gráfico' },
    contactInformation: {
      email: 'lucas.almeida@example.com',
      phone: '(31) 98845-2104',
      location: 'Belo Horizonte, MG',
      linkedin: 'lucasalmeida-design',
    },
    summary:
      'Designer gráfico com cinco anos de experiência em identidade visual, embalagens e campanhas digitais. Combina tipografia consistente com fechamento ágil de arquivos para mídia impressa e digital.',
    employmentHistory: [
      {
        position: 'Designer Gráfico Pleno',
        company: 'Casa Brisa Cosméticos',
        location: 'Belo Horizonte, MG',
        startDate: '2021-10',
        current: true,
        bullets: [
          'Criei identidades visuais e embalagens para quatro linhas vendidas em mais de 1.200 pontos de venda.',
          'Desenvolvi kits de criativos para mídia paga e e-mail que elevaram a taxa de cliques em 22%.',
          'Acompanhei provas gráficas e especificações técnicas em mais de 30 catálogos e materiais de feira.',
        ],
      },
      {
        position: 'Designer Gráfico Júnior',
        company: 'Agência Horizonte',
        location: 'Belo Horizonte, MG',
        startDate: '2019-07',
        endDate: '2021-09',
        bullets: [
          'Produzi apresentações comerciais, manuais de marca e peças digitais para 15 clientes de varejo.',
          'Organizei bibliotecas de ativos na suíte Adobe, reduzindo o tempo médio de revisão em 30%.',
          'Realizei tratamento de fotos e fechamento de arquivos CMYK e RGB para gráfica e web.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Design Gráfico',
        institution: 'Universidade Estadual de Minas Gerais',
        startDate: '2015-02',
        endDate: '2019-07',
      },
    ],
    skills: [
      { name: 'Adobe Illustrator', level: 'Expert' },
      { name: 'Adobe Photoshop', level: 'Expert' },
      { name: 'Adobe InDesign', level: 'Advanced' },
      { name: 'Identidade Visual', level: 'Advanced' },
      { name: 'Tipografia e Diagramação', level: 'Expert' },
      { name: 'Figma', level: 'Intermediate' },
    ],
    languages: [{ language: 'Português', proficiency: 'Native' }],
  },

  projectManager: {
    personalDetails: { firstName: 'Thiago', lastName: 'Ribeiro', jobTitle: 'Gerente de Projetos' },
    contactInformation: {
      email: 'thiago.ribeiro@example.com',
      phone: '(11) 99210-6634',
      location: 'São Paulo, SP',
      linkedin: 'thiagoribeiro-pmp',
    },
    summary:
      'Gerente de projetos certificado PMP com seis anos de experiência conduzindo projetos multidisciplinares de tecnologia e operações dentro do prazo e orçamento.',
    employmentHistory: [
      {
        position: 'Gerente de Projetos',
        company: 'Sistemas Planalto',
        location: 'São Paulo, SP',
        startDate: '2022-01',
        current: true,
        bullets: [
          'Entreguei 14 implantações corporativas com índice de 96% de cumprimento de prazo e escopo.',
          'Implantei revisões semanais de riscos e dependências, reduzindo escalonamentos tardios em 40%.',
          'Gerenciei contratos de fornecedores, alocação de equipes e reportes executivos para cinco áreas.',
        ],
      },
      {
        position: 'Coordenador de Projetos',
        company: 'Consultoria Vértice',
        location: 'Campinas, SP',
        startDate: '2019-04',
        endDate: '2021-12',
        bullets: [
          'Coordenei cronogramas, marcos e orçamentos de oito frentes simultâneas de migração de ERP.',
          'Padronizei fluxos no Jira e Asana, reduzindo o preparo de kickoff de cinco dias para um.',
          'Facilitei cerimônias ágeis e planos de ação de retrospectivas para 25 profissionais.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Engenharia de Produção',
        institution: 'Universidade Estadual de Campinas',
        startDate: '2014-03',
        endDate: '2018-12',
      },
    ],
    skills: [
      { name: 'Gestão de Cronogramas', level: 'Expert' },
      { name: 'Agile e Scrum', level: 'Advanced' },
      { name: 'Gestão de Riscos e Orçamento', level: 'Advanced' },
      { name: 'Comunicação com Stakeholders', level: 'Expert' },
      { name: 'Jira e Asana', level: 'Advanced' },
      { name: 'Melhoria de Processos', level: 'Advanced' },
    ],
    languages: [
      { language: 'Português', proficiency: 'Native' },
      { language: 'Inglês', proficiency: 'Fluent' },
    ],
  },

  accountant: {
    personalDetails: { firstName: 'Mariana', lastName: 'Oliveira', jobTitle: 'Contadora' },
    contactInformation: {
      email: 'mariana.oliveira@example.com',
      phone: '(41) 99654-3218',
      location: 'Curitiba, PR',
      linkedin: 'marianaoliveira-crc',
    },
    summary:
      'Contadora com seis anos de experiência em fechamento contábil mensal, conciliações patrimoniais, obrigações acessórias e demonstrações financeiras para empresas de médio porte.',
    employmentHistory: [
      {
        position: 'Contadora Sênior',
        company: 'Distribuidora Araucária',
        location: 'Curitiba, PR',
        startDate: '2022-02',
        current: true,
        bullets: [
          'Reduzi o prazo de fechamento mensal de nove para cinco dias úteis ao padronizar checklists de lançamentos.',
          'Conciliei contas a pagar, receber e movimentações intercompany sem ressalvas em auditoria externa.',
          'Elaborei balanços trimestrais, DRE e notas explicativas conforme normas CPC/IFRS.',
        ],
      },
      {
        position: 'Analista Contábil',
        company: 'Contabilidade Serra Sul',
        location: 'Curitiba, PR',
        startDate: '2019-07',
        endDate: '2022-01',
        bullets: [
          'Atendi carteira de 22 empresas do Lucro Presumido e Simples Nacional em rotinas contábeis e fiscais.',
          'Identifiquei cobranças duplicadas de fornecedores em revisões de razão, gerando economia de R$ 180 mil.',
          'Conduzi a migração de 12 clientes para ERP em nuvem com conciliação integral de saldos.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Ciências Contábeis',
        institution: 'Universidade Federal do Paraná',
        startDate: '2015-02',
        endDate: '2019-07',
      },
    ],
    skills: [
      { name: 'Fechamento Contábil', level: 'Expert' },
      { name: 'Normas CPC e IFRS', level: 'Expert' },
      { name: 'Conciliação Bancária e Fiscal', level: 'Expert' },
      { name: 'Obrigações Acessórias (SPED)', level: 'Advanced' },
      { name: 'ERPs (TOTVS e Conta Azul)', level: 'Advanced' },
      { name: 'Microsoft Excel', level: 'Expert' },
    ],
    languages: [{ language: 'Português', proficiency: 'Native' }],
  },

  financialAnalyst: {
    personalDetails: { firstName: 'Bruno', lastName: 'Carvalho', jobTitle: 'Analista Financeiro' },
    contactInformation: {
      email: 'bruno.carvalho@example.com',
      phone: '(11) 98330-4412',
      location: 'São Paulo, SP',
      linkedin: 'brunocarvalho-financas',
    },
    summary:
      'Analista financeiro com cinco anos de experiência em FP&A, orçamento anual, projeção de fluxo de caixa e análise de variações para apoiar decisões da diretoria.',
    employmentHistory: [
      {
        position: 'Analista Financeiro Sênior',
        company: 'Nuvem Gestão Empresarial',
        location: 'São Paulo, SP',
        startDate: '2022-06',
        current: true,
        bullets: [
          'Conduzi o orçamento anual e a projeção móvel de fluxo de caixa de 12 meses para seis departamentos.',
          'Desenvolvi modelos de margem por produto que embasaram revisão de preços, elevando a margem bruta em 3,2 p.p.',
          'Preparei relatórios mensais de previsto x realizado e acompanhamento de headcount para o conselho.',
        ],
      },
      {
        position: 'Analista Financeiro Pleno',
        company: 'TransBrasil Logística',
        location: 'Barueri, SP',
        startDate: '2020-02',
        endDate: '2022-05',
        bullets: [
          'Avaliei projetos de investimento de capital com estudos de VPL, TIR e payback.',
          'Automatizei relatórios regionais de DRE em Excel e Power BI, reduzindo o tempo de fechamento em 50%.',
          'Apoiei a renegociação de contratos de frota que resultaram em economia anual de R$ 950 mil.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Ciências Econômicas',
        institution: 'Universidade Presbiteriana Paulista',
        startDate: '2016-02',
        endDate: '2019-12',
      },
    ],
    skills: [
      { name: 'FP&A e Orçamento', level: 'Expert' },
      { name: 'Modelagem Financeira', level: 'Expert' },
      { name: 'Fluxo de Caixa e DRE', level: 'Expert' },
      { name: 'Excel Avançado', level: 'Expert' },
      { name: 'Power BI', level: 'Advanced' },
      { name: 'SQL', level: 'Intermediate' },
    ],
    languages: [
      { language: 'Português', proficiency: 'Native' },
      { language: 'Inglês', proficiency: 'Fluent' },
    ],
  },

  humanResources: {
    personalDetails: {
      firstName: 'Larissa',
      lastName: 'Martins',
      jobTitle: 'Analista de Recursos Humanos',
    },
    contactInformation: {
      email: 'larissa.martins@example.com',
      phone: '(11) 99541-7720',
      location: 'São Paulo, SP',
      linkedin: 'larissamartins-rh',
    },
    summary:
      'Analista de Recursos Humanos com cinco anos de experiência em recrutamento e seleção de ponta a ponta, onboarding, gestão de benefícios e clima organizacional.',
    employmentHistory: [
      {
        position: 'Analista de Recursos Humanos Pleno',
        company: 'Lógica Tecnologia',
        location: 'São Paulo, SP',
        startDate: '2022-03',
        current: true,
        bullets: [
          'Conduzi mais de 65 contratações por ano, reduzindo o tempo médio de fechamento de vagas de 48 para 31 dias.',
          'Estruturei trilhas de onboarding de 30-60-90 dias, elevando a satisfação de novos colaboradores para 94%.',
          'Administrei cadastro de pessoas, férias e benefícios para uma equipe de 240 colaboradores.',
        ],
      },
      {
        position: 'Assistente de Gente e Gestão',
        company: 'Rede Saúde Paulista',
        location: 'Santo André, SP',
        startDate: '2019-08',
        endDate: '2022-02',
        bullets: [
          'Agendei mais de 400 entrevistas e mantive o funil de vagas atualizado na plataforma Gupy.',
          'Atendi dúvidas diárias de folha, ponto e benefícios com prazo médio de resposta inferior a 24 horas.',
          'Apoiei ciclos semestrais de avaliação de desempenho com 98% de adesão da liderança.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Psicologia',
        institution: 'Universidade Metodista de São Paulo',
        startDate: '2015-02',
        endDate: '2019-07',
      },
    ],
    skills: [
      { name: 'Recrutamento e Seleção', level: 'Expert' },
      { name: 'Onboarding de Pessoas', level: 'Expert' },
      { name: 'Sistemas de RH (Gupy, Senior)', level: 'Advanced' },
      { name: 'Gestão de Benefícios', level: 'Advanced' },
      { name: 'Avaliação de Desempenho', level: 'Advanced' },
      { name: 'Legislação Trabalhista (CLT)', level: 'Intermediate' },
    ],
    languages: [{ language: 'Português', proficiency: 'Native' }],
  },

  digitalMarketing: {
    personalDetails: {
      firstName: 'Amanda',
      lastName: 'Souza',
      jobTitle: 'Analista de Marketing Digital',
    },
    contactInformation: {
      email: 'amanda.souza@example.com',
      phone: '(11) 98114-5529',
      location: 'Florianópolis, SC',
      linkedin: 'amandasouza-mkt',
    },
    summary:
      'Analista de marketing digital com cinco anos de experiência em mídia paga, SEO e automação de e-mail para e-commerce e empresas SaaS.',
    employmentHistory: [
      {
        position: 'Analista de Marketing Digital Pleno',
        company: 'Maré Moda e Casa',
        location: 'Florianópolis, SC',
        startDate: '2022-04',
        current: true,
        bullets: [
          'Gerenciei R$ 1,5 milhão anuais em Google Ads e Meta Ads, elevando o retorno sobre investimento de 2,8x para 4,1x.',
          'Ampliei o tráfego orgânico não-branded em 78% no ano com melhorias técnicas de SEO e páginas de categoria.',
          'Implementei fluxos automatizados de boas-vindas e carrinho abandonado responsáveis por 24% da receita mensal.',
        ],
      },
      {
        position: 'Assistente de Marketing',
        company: 'Agência Ilha Digital',
        location: 'Florianópolis, SC',
        startDate: '2019-10',
        endDate: '2022-03',
        bullets: [
          'Executei testes A/B em landing pages de 12 contas, elevando a conversão média de leads em 19%.',
          'Configurei relatórios semanais de atribuição no GA4 e Looker Studio para clientes de varejo e serviços.',
          'Organizei calendários de campanhas sazonais junto aos times de redação e design.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Comunicação Social — Publicidade e Propaganda',
        institution: 'Universidade Federal de Santa Catarina',
        startDate: '2015-03',
        endDate: '2019-07',
      },
    ],
    skills: [
      { name: 'Google Ads e Meta Ads', level: 'Expert' },
      { name: 'SEO e Conteúdo', level: 'Advanced' },
      { name: 'Google Analytics 4', level: 'Advanced' },
      { name: 'RD Station e E-mail Marketing', level: 'Advanced' },
      { name: 'Otimização de Conversão', level: 'Advanced' },
      { name: 'Looker Studio', level: 'Intermediate' },
    ],
    languages: [
      { language: 'Português', proficiency: 'Native' },
      { language: 'Inglês', proficiency: 'Conversational' },
    ],
  },

  salesRepresentative: {
    personalDetails: { firstName: 'Gabriel', lastName: 'Lima', jobTitle: 'Executivo de Vendas' },
    contactInformation: {
      email: 'gabriel.lima@example.com',
      phone: '(11) 97432-1190',
      location: 'São Paulo, SP',
      linkedin: 'gabriellima-vendas',
    },
    summary:
      'Executivo de vendas B2B com cinco anos de experiência conduzindo prospecção, demonstrações consultivas e fechamento de contratos, superando metas trimestrais de receita.',
    employmentHistory: [
      {
        position: 'Executivo de Contas B2B',
        company: 'FaturaNuvem',
        location: 'São Paulo, SP',
        startDate: '2022-01',
        current: true,
        bullets: [
          'Superou a meta anual por três anos seguidos (118% de atingimento médio), fechando R$ 3,6 milhões em novos contratos.',
          'Reduziu o ciclo médio de vendas de 54 para 36 dias com diagnóstico estruturado e plano de implantação.',
          'Estruturou programa de indicações com clientes ativos responsável por 22% do pipeline trimestral.',
        ],
      },
      {
        position: 'Pré-Vendedor (SDR)',
        company: 'RotaCerta Sistemas',
        location: 'Campinas, SP',
        startDate: '2019-09',
        endDate: '2021-12',
        bullets: [
          'Agendou mais de 35 demonstrações qualificadas por trimestre por meio de cadências outbound.',
          'Manteve CRM atualizado no HubSpot e Pipedrive com taxa de 74% de conversão para oportunidade.',
          'Treinou quatro novos SDRs em scripts de qualificação e contorno de objeções.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Administração',
        institution: 'Pontifícia Universidade Católica de Campinas',
        startDate: '2015-02',
        endDate: '2019-07',
      },
    ],
    skills: [
      { name: 'Vendas Consultivas B2B', level: 'Expert' },
      { name: 'Prospecção e Pipeline', level: 'Expert' },
      { name: 'Negociação e Fechamento', level: 'Advanced' },
      { name: 'HubSpot e Salesforce', level: 'Advanced' },
      { name: 'Previsão de Vendas', level: 'Advanced' },
      { name: 'Apresentações Comerciais', level: 'Expert' },
    ],
    languages: [
      { language: 'Português', proficiency: 'Native' },
      { language: 'Inglês', proficiency: 'Conversational' },
    ],
  },

  customerSuccess: {
    personalDetails: {
      firstName: 'Renata',
      lastName: 'Barbosa',
      jobTitle: 'Gerente de Sucesso do Cliente',
    },
    contactInformation: {
      email: 'renata.barbosa@example.com',
      phone: '(11) 98902-3315',
      location: 'São Paulo, SP',
      linkedin: 'renatabarbosa-cs',
    },
    summary:
      'Gerente de Sucesso do Cliente com seis anos em software B2B, conduzindo carteiras recorrentes do onboarding à renovação e expansão com foco em retenção.',
    employmentHistory: [
      {
        position: 'Gerente de Sucesso do Cliente',
        company: 'AgendaFácil Software',
        location: 'São Paulo, SP',
        startDate: '2021-03',
        current: true,
        bullets: [
          'Gerenciei carteira de 120 contas B2B no HubSpot, mantendo 94% de retenção bruta e 112% de retenção líquida.',
          'Conduzi o onboarding de mais de 40 novas empresas por trimestre, reduzindo o tempo até o primeiro valor em 30%.',
          'Criei relatórios mensais de churn e health score que sinalizavam riscos 60 dias antes da renovação.',
        ],
      },
      {
        position: 'Especialista de Contas',
        company: 'Fluxo Trabalho SaaS',
        location: 'São Paulo, SP',
        startDate: '2018-09',
        endDate: '2021-02',
        bullets: [
          'Liderou reuniões trimestrais de resultados (QBR) e treinamentos online para 85 pequenas empresas.',
          'Levou prioridades de clientes ao time de produto, contribuindo para um ganho de 14 pontos no NPS.',
          'Identificou oportunidades de upsell que geraram R$ 620 mil em expansão anual.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Relações Públicas',
        institution: 'Universidade Estadual Paulista',
        startDate: '2014-03',
        endDate: '2018-07',
      },
    ],
    skills: [
      { name: 'Onboarding de Clientes', level: 'Expert' },
      { name: 'Renovações e Upsell', level: 'Expert' },
      { name: 'HubSpot e Salesforce', level: 'Advanced' },
      { name: 'Gestão de Churn e NPS', level: 'Advanced' },
      { name: 'Reuniões Executivas (QBR)', level: 'Advanced' },
      { name: 'Relacionamento B2B', level: 'Expert' },
    ],
    languages: [
      { language: 'Português', proficiency: 'Native' },
      { language: 'Inglês', proficiency: 'Fluent' },
    ],
  },

  customerService: {
    personalDetails: {
      firstName: 'Felipe',
      lastName: 'Rocha',
      jobTitle: 'Especialista em Atendimento ao Cliente',
    },
    contactInformation: {
      email: 'felipe.rocha@example.com',
      phone: '(21) 98211-9045',
      location: 'Rio de Janeiro, RJ',
      linkedin: 'feliperocha-suporte',
    },
    summary:
      'Especialista em atendimento ao cliente com quatro anos de experiência resolvendo chamados de chat, e-mail e telefone com alto índice de satisfação (CSAT) e resolução no primeiro contato.',
    employmentHistory: [
      {
        position: 'Especialista de Atendimento Sênior',
        company: 'Casa Prática E-commerce',
        location: 'Rio de Janeiro, RJ',
        startDate: '2022-05',
        current: true,
        bullets: [
          'Atendi mais de 65 chamados diários via Zendesk (chat, e-mail e voz) mantendo 97% de satisfação (CSAT).',
          'Alcancei 86% de resolução no primeiro contato em demandas de cobrança, entregas e trocas.',
          'Escrevi 28 artigos na central de ajuda que reduziram em 21% o volume de dúvidas repetitivas.',
        ],
      },
      {
        position: 'Analista de Suporte ao Cliente',
        company: 'Conecta Telecom',
        location: 'Niterói, RJ',
        startDate: '2020-04',
        endDate: '2022-04',
        bullets: [
          'Orientei clientes na configuração de contas e suporte técnico mantendo tempo médio abaixo de 6 minutos.',
          'Reverti cancelamentos em disputas de fatura, retendo mais de 180 clientes por ano.',
          'Apoiei a integração de cinco novos atendentes com monitoria de qualidade e feedback.',
        ],
      },
    ],
    education: [
      {
        degree: 'Tecnólogo',
        field: 'Gestão Comercial',
        institution: 'Faculdade Carioca de Tecnologia',
        startDate: '2018-02',
        endDate: '2020-06',
      },
    ],
    skills: [
      { name: 'Atendimento Omnichannel', level: 'Expert' },
      { name: 'Zendesk e Intercom', level: 'Advanced' },
      { name: 'Resolução de Conflitos', level: 'Expert' },
      { name: 'Base de Conhecimento', level: 'Advanced' },
      { name: 'Gestão de Pedidos e Cobrança', level: 'Advanced' },
      { name: 'Monitoria de Qualidade', level: 'Intermediate' },
    ],
    languages: [{ language: 'Português', proficiency: 'Native' }],
  },

  nurse: {
    personalDetails: { firstName: 'Fernanda', lastName: 'Duarte', jobTitle: 'Enfermeira' },
    contactInformation: {
      email: 'fernanda.duarte@example.com',
      phone: '(51) 99345-6721',
      location: 'Porto Alegre, RS',
      linkedin: 'fernandaduarte-enf',
    },
    summary:
      'Enfermeira assistencial com seis anos de experiência em internação clínico-cirúrgica e atendimento ambulatorial. Atuação focada em segurança medicamentosa, triagem, prontuário eletrônico e cuidado humanizado.',
    employmentHistory: [
      {
        position: 'Enfermeira Assistencial — Clínica Médica',
        company: 'Hospital Vale Verde',
        location: 'Porto Alegre, RS',
        startDate: '2021-06',
        current: true,
        bullets: [
          'Conduzi planos de cuidados, terapia intravenosa e monitoramento pós-operatório em plantões de 12 horas.',
          'Reduzi em 24% as divergências de checagem medicamentosa após liderar auditoria de código de barras na ala.',
          'Orientei seis enfermeiros recém-formados em triagem, alta segura e registros no prontuário Tasy.',
        ],
      },
      {
        position: 'Enfermeira Ambulatorial',
        company: 'Clínica Integra Saúde',
        location: 'Canoas, RS',
        startDate: '2019-07',
        endDate: '2021-05',
        bullets: [
          'Realizei classificação de risco e acolhimento de mais de 30 pacientes por dia junto à equipe médica.',
          'Executei vacinação, curativos complexos e acompanhamento de pacientes crônicos.',
          'Organizei encaminhamentos e retorno de exames, ampliando a adesão a consultas preventivas em 15%.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Enfermagem',
        institution: 'Universidade Federal de Ciências da Saúde',
        startDate: '2015-03',
        endDate: '2019-07',
      },
    ],
    skills: [
      { name: 'Avaliação Clínica e Triagem', level: 'Expert' },
      { name: 'Segurança Medicamentosa', level: 'Expert' },
      { name: 'Prontuário Eletrônico (Tasy/MV)', level: 'Advanced' },
      { name: 'Curativos e Terapia IV', level: 'Advanced' },
      { name: 'Educação ao Paciente', level: 'Expert' },
      { name: 'Suporte Básico e Avançado (BLS/ACLS)', level: 'Expert' },
    ],
    languages: [{ language: 'Português', proficiency: 'Native' }],
  },

  medicalAssistant: {
    personalDetails: {
      firstName: 'Patrícia',
      lastName: 'Gomes',
      jobTitle: 'Técnica de Enfermagem e Apoio Clínico',
    },
    contactInformation: {
      email: 'patricia.gomes@example.com',
      phone: '(11) 98650-4421',
      location: 'Campinas, SP',
      linkedin: 'patriciagomes-saude',
    },
    summary:
      'Técnica de enfermagem e apoio clínico com quatro anos de experiência em consultórios e clínicas multidisciplinares. Une aferição precisa de sinais vitais e coleta com acolhimento organizado na recepção.',
    employmentHistory: [
      {
        position: 'Técnica de Enfermagem — Ambulatório',
        company: 'Clínica Família Campinas',
        location: 'Campinas, SP',
        startDate: '2022-02',
        current: true,
        bullets: [
          'Acolhi mais de 35 pacientes por dia, registrando sinais vitais, medicações e histórico no prontuário eletrônico.',
          'Realizei coleta de exames laboratoriais e eletrocardiogramas seguindo protocolos de biossegurança e LGPD.',
          'Organizei preparo de salas e reposição de insumos, reduzindo o tempo médio de espera em 18%.',
        ],
      },
      {
        position: 'Auxiliar de Apoio Clínico',
        company: 'Centro Pediátrico Sol',
        location: 'Campinas, SP',
        startDate: '2020-06',
        endDate: '2022-01',
        bullets: [
          'Conferi autorizações de convênios e agendei retornos para mais de 200 atendimentos semanais.',
          'Orientei famílias sobre preparo de exames e documentação antes das consultas.',
          'Reduzi faltas em consultas em 22% com confirmação ativa por WhatsApp e telefone.',
        ],
      },
    ],
    education: [
      {
        degree: 'Curso Técnico',
        field: 'Enfermagem',
        institution: 'Escola Técnica Paulista de Saúde',
        startDate: '2018-08',
        endDate: '2020-05',
      },
    ],
    skills: [
      { name: 'Sinais Vitais e Acolhimento', level: 'Expert' },
      { name: 'Coleta e Eletrocardiograma', level: 'Advanced' },
      { name: 'Prontuário Eletrônico', level: 'Advanced' },
      { name: 'Autorização de Convênios', level: 'Advanced' },
      { name: 'Biossegurança e LGPD', level: 'Expert' },
      { name: 'Agendamento Clínico', level: 'Expert' },
    ],
    languages: [{ language: 'Português', proficiency: 'Native' }],
  },

  teacher: {
    personalDetails: { firstName: 'Marcelo', lastName: 'Teixeira', jobTitle: 'Professor' },
    contactInformation: {
      email: 'marcelo.teixeira@example.com',
      phone: '(31) 99180-3342',
      location: 'Belo Horizonte, MG',
      linkedin: 'marceloteixeira-edu',
    },
    summary:
      'Professor licenciado com seis anos de experiência no ensino fundamental II e médio, planejando aulas alinhadas à BNCC e estratégias ativas que elevam o desempenho em leitura e escrita.',
    employmentHistory: [
      {
        position: 'Professor de Língua Portuguesa e Redação',
        company: 'Colégio Serra Azul',
        location: 'Belo Horizonte, MG',
        startDate: '2021-08',
        current: true,
        bullets: [
          'Lecionei para cinco turmas do ensino médio (135 alunos), elevando em 16% a média das notas de redação.',
          'Desenvolvi oficinas de leitura e adaptações pedagógicas em parceria com a coordenação escolar.',
          'Conduzi plantões de redação e reuniões com famílias atingindo 95% de participação.',
        ],
      },
      {
        position: 'Professor de Ensino Fundamental II',
        company: 'Escola Novo Horizonte',
        location: 'Contagem, MG',
        startDate: '2019-02',
        endDate: '2021-07',
        bullets: [
          'Criei projetos interdisciplinares e rubricas de avaliação contínua alinhados à BNCC para 110 estudantes.',
          'Utilizei Google Classroom e portfólios digitais para acompanhar a evolução semanal das turmas.',
          'Coordenei o clube de leitura e debate escolar por dois anos letivos.',
        ],
      },
    ],
    education: [
      {
        degree: 'Licenciatura',
        field: 'Letras — Português',
        institution: 'Universidade Federal de Minas Gerais',
        startDate: '2015-03',
        endDate: '2018-12',
      },
    ],
    skills: [
      { name: 'Planejamento de Aulas (BNCC)', level: 'Expert' },
      { name: 'Gestão de Sala de Aula', level: 'Expert' },
      { name: 'Metodologias Ativas', level: 'Advanced' },
      { name: 'Avaliação Formativa', level: 'Advanced' },
      { name: 'Google Classroom', level: 'Advanced' },
      { name: 'Comunicação com Famílias', level: 'Expert' },
    ],
    languages: [{ language: 'Português', proficiency: 'Native' }],
  },

  administrativeAssistant: {
    personalDetails: {
      firstName: 'Aline',
      lastName: 'Pereira',
      jobTitle: 'Assistente Administrativo',
    },
    contactInformation: {
      email: 'aline.pereira@example.com',
      phone: '(11) 98451-2290',
      location: 'São Paulo, SP',
      linkedin: 'alinepereira-admin',
    },
    summary:
      'Assistente administrativa organizada com cinco anos de experiência em gestão de agendas, controle de fornecedores, planilhas financeiras e suporte às rotinas de escritório.',
    employmentHistory: [
      {
        position: 'Assistente Administrativo Pleno',
        company: 'Aliança Consultoria Empresarial',
        location: 'São Paulo, SP',
        startDate: '2021-09',
        current: true,
        bullets: [
          'Gerenciei agendas, viagens corporativas e prestações de contas para três diretores.',
          'Organizei eventos internos para 80 colaboradores mantendo os custos 12% abaixo do orçamento.',
          'Reestruturei pastas digitais e contratos de fornecedores, reduzindo pela metade o tempo de conferência de notas.',
        ],
      },
      {
        position: 'Auxiliar de Escritório',
        company: 'Escritório Paulista Advocacia',
        location: 'São Paulo, SP',
        startDate: '2019-05',
        endDate: '2021-08',
        bullets: [
          'Atendi mais de 40 clientes por semana, organizando recepção e reservas de salas de reunião.',
          'Controlei compras de suprimentos e lançamentos de boletos para 45 profissionais sem atrasos.',
          'Preparei planilhas de controle no Excel, atas de reunião e apresentações institucionais.',
        ],
      },
    ],
    education: [
      {
        degree: 'Tecnólogo',
        field: 'Processos Gerenciais',
        institution: 'Faculdade de Tecnologia de São Paulo',
        startDate: '2017-02',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Gestão de Agendas e Viagens', level: 'Expert' },
      { name: 'Excel e Google Workspace', level: 'Expert' },
      { name: 'Controle de Notas e Despesas', level: 'Advanced' },
      { name: 'Organização de Eventos', level: 'Advanced' },
      { name: 'Arquivo Digital e Contratos', level: 'Expert' },
      { name: 'Atendimento a Clientes', level: 'Advanced' },
    ],
    languages: [{ language: 'Português', proficiency: 'Native' }],
  },

  operationsManager: {
    personalDetails: { firstName: 'Rodrigo', lastName: 'Azevedo', jobTitle: 'Gerente de Operações' },
    contactInformation: {
      email: 'rodrigo.azevedo@example.com',
      phone: '(11) 99712-8834',
      location: 'Barueri, SP',
      linkedin: 'rodrigoazevedo-ops',
    },
    summary:
      'Gerente de operações com sete anos de experiência liderando equipes de atendimento e distribuição, elevando indicadores de SLA e reduzindo desperdícios com ferramentas Lean.',
    employmentHistory: [
      {
        position: 'Gerente de Operações',
        company: 'Distribuidora Paulista Central',
        location: 'Barueri, SP',
        startDate: '2021-04',
        current: true,
        bullets: [
          'Liderei equipe de 32 pessoas em dois turnos, elevando o índice de entrega no prazo de 91% para 98,4%.',
          'Renegociei contratos de embalagens e transportadoras regionais, gerando economia anual de R$ 780 mil.',
          'Implantei reuniões diárias de KPIs e padrão 5S, reduzindo erros de separação em 34%.',
        ],
      },
      {
        position: 'Supervisor de Operações',
        company: 'Frota Urbana Serviços',
        location: 'Osasco, SP',
        startDate: '2018-07',
        endDate: '2021-03',
        bullets: [
          'Supervisionei 18 despachantes e técnicos, elevando o cumprimento de manutenção preventiva para 96%.',
          'Reorganizei escalas de turno, reduzindo horas extras em 19% nos meses de pico.',
          'Conduzi auditorias de segurança atingindo 24 meses consecutivos sem acidentes com afastamento.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Engenharia de Produção',
        institution: 'Universidade Mackenzie',
        startDate: '2014-02',
        endDate: '2018-06',
      },
    ],
    skills: [
      { name: 'Melhoria Contínua (Lean / 5S)', level: 'Expert' },
      { name: 'Liderança de Equipes', level: 'Expert' },
      { name: 'Gestão de KPIs e SLAs', level: 'Expert' },
      { name: 'Orçamento e Fornecedores', level: 'Advanced' },
      { name: 'Planejamento de Capacidade', level: 'Advanced' },
      { name: 'Segurança Operacional', level: 'Advanced' },
    ],
    languages: [{ language: 'Português', proficiency: 'Native' }],
  },

  logisticsCoordinator: {
    personalDetails: {
      firstName: 'Eduardo',
      lastName: 'Santos',
      jobTitle: 'Coordenador de Logística',
    },
    contactInformation: {
      email: 'eduardo.santos@example.com',
      phone: '(19) 99104-5582',
      location: 'Campinas, SP',
      linkedin: 'eduardosantos-logistica',
    },
    summary:
      'Coordenador de logística e cadeia de suprimentos com cinco anos de experiência em gestão de fretes, acuracidade de estoque e acompanhamento de pedidos em ERP.',
    employmentHistory: [
      {
        position: 'Coordenador de Logística',
        company: 'Peças Industriais do Sudeste',
        location: 'Campinas, SP',
        startDate: '2021-11',
        current: true,
        bullets: [
          'Coordenei mais de 180 embarques semanais fracionados e dedicados com 98% de entregas no prazo.',
          'Implementei inventários rotativos no ERP, elevando a acuracidade de estoque de 93% para 99,2%.',
          'Consolidei rotas regionais com três transportadoras, reduzindo o custo de frete em 14% ao ano.',
        ],
      },
      {
        position: 'Analista de Expedição e Estoque',
        company: 'Metalúrgica Bandeirantes',
        location: 'Jundiaí, SP',
        startDate: '2019-06',
        endDate: '2021-10',
        bullets: [
          'Emiti romaneios, notas fiscais e agendamentos de coleta para clientes nacionais e exportação.',
          'Tratei ocorrências de transporte e urgências junto à área de compras em até 24 horas.',
          'Mantive alertas de estoque mínimo para 450 itens críticos, evitando paradas de produção.',
        ],
      },
    ],
    education: [
      {
        degree: 'Tecnólogo',
        field: 'Logística',
        institution: 'FATEC Campinas',
        startDate: '2016-02',
        endDate: '2019-06',
      },
    ],
    skills: [
      { name: 'Gestão de Fretes e Transportadoras', level: 'Expert' },
      { name: 'Controle de Estoque e Inventário', level: 'Expert' },
      { name: 'ERP e WMS (SAP, TOTVS)', level: 'Advanced' },
      { name: 'Documentação Fiscal e Expedição', level: 'Advanced' },
      { name: 'Excel e Planejamento de Demanda', level: 'Advanced' },
      { name: 'Negociação com Fornecedores', level: 'Advanced' },
    ],
    languages: [{ language: 'Português', proficiency: 'Native' }],
  },

  hospitalityManager: {
    personalDetails: {
      firstName: 'Carolina',
      lastName: 'Borges',
      jobTitle: 'Gerente de Hotelaria e Restaurante',
    },
    contactInformation: {
      email: 'carolina.borges@example.com',
      phone: '(21) 99812-3044',
      location: 'Rio de Janeiro, RJ',
      linkedin: 'carolinaborges-hotelaria',
    },
    summary:
      'Gerente de hotelaria e restaurante com seis anos de experiência conduzindo operação de salão e hospedagem, controle de CMV e escalas com alto padrão de hospitalidade.',
    employmentHistory: [
      {
        position: 'Gerente Geral de Restaurante',
        company: 'Bistrô Vila Mar',
        location: 'Rio de Janeiro, RJ',
        startDate: '2022-01',
        current: true,
        bullets: [
          'Liderei equipe de 28 pessoas entre salão e cozinha em operação com faturamento anual de R$ 6,2 milhões.',
          'Reduzi o desperdício de insumos (CMV) em 4,5% por meio de inventário semanal e cotação de fornecedores.',
          'Elevei a avaliação média dos clientes de 4,3 para 4,8 estrelas com treinamentos de ritmo de serviço.',
        ],
      },
      {
        position: 'Subgerente de Operações Hoteleiras',
        company: 'Hotel Boutique Leme',
        location: 'Rio de Janeiro, RJ',
        startDate: '2019-05',
        endDate: '2021-12',
        bullets: [
          'Supervisionei recepção, governança e eventos em hotel de 110 quartos durante alta temporada.',
          'Coordenei mais de 50 eventos corporativos e sociais por ano com 98% de aprovação dos hóspedes.',
          'Planejei escalas semanais mantendo o custo de mão de obra dentro da meta de 27%.',
        ],
      },
    ],
    education: [
      {
        degree: 'Bacharelado',
        field: 'Turismo e Hotelaria',
        institution: 'Universidade Federal Fluminense',
        startDate: '2015-03',
        endDate: '2019-07',
      },
    ],
    skills: [
      { name: 'Experiência do Hóspede e Cliente', level: 'Expert' },
      { name: 'Escalas e Treinamento de Equipe', level: 'Expert' },
      { name: 'Controle de CMV e Custos', level: 'Advanced' },
      { name: 'Gestão de Eventos e Banquetes', level: 'Advanced' },
      { name: 'Sistemas PDV e PMS', level: 'Advanced' },
      { name: 'Boas Práticas Sanitárias', level: 'Expert' },
    ],
    languages: [
      { language: 'Português', proficiency: 'Native' },
      { language: 'Inglês', proficiency: 'Fluent' },
      { language: 'Espanhol', proficiency: 'Conversational' },
    ],
  },
};
