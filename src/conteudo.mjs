// Todo o texto do site, em português (pt) e inglês (en). Para mudar um texto, mude aqui e rode: node build.mjs
// Nomes de cliente não entram neste arquivo: o repositório é público.
export const site = {
  url: 'https://sgeengenharia.com',
  email: 'contato@sgeengenharia.com',
  fones: [
    { pais: { pt: 'Brasil', en: 'Brazil' }, tel: '+5511991355251', ver: '+55 11 99135-5251' },
    { pais: { pt: 'Portugal', en: 'Portugal' }, tel: '+351928155392', ver: '+351 928 155 392' },
  ],
  razao: 'SGE Solução Gestão Engenharia Ltda', cnpj: '02.078.331/0001-70',
};

export const ui = {
  pt: {
    menu: ['Início', 'Serviços', 'Obras', 'Sobre', 'Contato'], outro: 'English', pular: 'Pular para o conteúdo', abrirMenu: 'Menu',
    verObras: 'Ver as obras', falar: 'Falar com a SGE', todas: 'Ver todas as obras', servicosLink: 'Ver os serviços em detalhe',
    local: 'Local', periodo: 'Período', tipo: 'Tipo', papel: 'Atuação', situacao: 'A situação', feito: 'O trabalho', proxima: 'Próxima obra',
    filtros: { todas: 'Todas', ind: 'Industrial e comercial', infra: 'Infraestrutura', solo: 'Tratamento de solo', patr: 'Patrimônio histórico' },
    ilustracao: 'Desenho ilustrativo, sem escala.', arquivo: 'Foto de arquivo', ilustrativa: 'Imagem ilustrativa.', paises: 'Brasil e Portugal', ligar: 'Ligar', whats: 'WhatsApp', zap: 'Olá! Vi o site da SGE e gostaria de falar sobre uma obra.',
    e404: ['Página não encontrada', 'O endereço mudou ou foi digitado errado.', 'Voltar ao início'],
  },
  en: {
    menu: ['Home', 'Services', 'Projects', 'About', 'Contact'], outro: 'Português', pular: 'Skip to content', abrirMenu: 'Menu',
    verObras: 'See our projects', falar: 'Talk to SGE', todas: 'See all projects', servicosLink: 'See services in detail',
    local: 'Location', periodo: 'Period', tipo: 'Type', papel: 'Role', situacao: 'The situation', feito: 'The work', proxima: 'Next project',
    filtros: { todas: 'All', ind: 'Industrial and commercial', infra: 'Infrastructure', solo: 'Ground treatment', patr: 'Heritage' },
    ilustracao: 'Illustration, not to scale.', arquivo: 'Archive photo', ilustrativa: 'Illustrative image.', paises: 'Brazil and Portugal', ligar: 'Call', whats: 'WhatsApp', zap: 'Hello! I saw the SGE website and would like to talk about a project.',
    e404: ['Page not found', 'The address has changed or was mistyped.', 'Back to home'],
  },
};

export const inicio = {
  pt: {
    titulo: 'SGE Engenharia: fundações, contenções e túneis', desc: 'Projeto geotécnico, acompanhamento de obra e laudos de fundações, contenções e túneis no Brasil e em Portugal. Experiência desde 1981.',
    h1: 'Fundações, contenções e túneis, com experiência desde 1981',
    lead: 'A SGE projeta, acompanha e avalia obras geotécnicas para indústrias, construtoras e escritórios de arquitetura no Brasil e em Portugal.',
    heroiAlt: 'Interior do túnel com revestimento de concreto projetado', chaoT: 'O trabalho começa abaixo do piso', obrasT: 'Obras', contatoT: 'Tem uma obra para discutir?',
    contatoP: 'Mande a sondagem, o projeto ou uma foto do problema. Quem responde é um engenheiro.',
  },
  en: {
    titulo: 'SGE Engenharia: foundations, retaining walls and tunnels', desc: 'Geotechnical design, site supervision and technical reports for foundations, retaining structures and tunnels in Brazil and Portugal. Experience since 1981.',
    h1: 'Foundations, retaining walls and tunnels, with experience since 1981',
    lead: 'SGE designs, supervises and assesses geotechnical works for industry, contractors and architects in Brazil and Portugal.',
    heroiAlt: 'Tunnel interior lined with sprayed concrete', chaoT: 'Our work starts below the floor slab', obrasT: 'Projects', contatoT: 'Have a project to discuss?',
    contatoP: 'Send us the borehole logs, the drawings or a photo of the problem. An engineer will answer.',
  },
};

export const chao = {
  pt: [['Fundações', 'Escolha e dimensionamento de estacas, reforço de fundação existente e prova de carga.'], ['Contenções', 'Cortinas atirantadas, muros de arrimo e estabilização de taludes.'], ['Túneis', 'Escavação em área urbana, com análise do maciço e do suporte a cada avanço.'], ['Tratamento de solo', 'Injeções e colunas para firmar terreno fraco sob estruturas novas ou em uso.']],
  en: [['Foundations', 'Pile selection and design, underpinning of existing foundations and load testing.'], ['Retaining walls', 'Anchored walls, conventional retaining walls and slope stabilisation.'], ['Tunnels', 'Excavation in urban areas, with ground and support checked at each advance.'], ['Ground treatment', 'Grouting and columns to firm up weak soil under new or occupied structures.']],
};

export const servicos = {
  pt: {
    titulo: 'Serviços', desc: 'Projeto geotécnico, gestão e fiscalização de obra, laudos e consultoria em fundações, contenções, túneis e tratamento de solo.',
    h1: 'Serviços', lead: 'A SGE pode entrar no projeto, durante a obra ou quando a estrutura já existe e apresentou um problema.',
    grupos: [
      ['Projetos', 'Antes da obra', ['Fundações e reforço de fundações', 'Muros de arrimo e cortinas atirantadas', 'Estabilização de taludes', 'Escavações e túneis em área urbana', 'Tratamento de solos', 'Fundações de pontes, viadutos e parques eólicos']],
      ['Gestão e fiscalização', 'Durante a obra', ['Conferência do projeto e das sondagens antes do início', 'Visitas técnicas com relatório', 'Acompanhamento do método de execução', 'Leitura e avaliação da instrumentação', 'Solução para imprevisto de campo', 'Treinamento de equipes de túnel e geotecnia']],
      ['Laudos e consultoria', 'Com a estrutura pronta', ['Laudo de segurança de estruturas, fundações e contenções', 'Inspeção de cortinas atirantadas: corrosão dos tirantes e estado da drenagem', 'Prova de carga estática em fundações', 'Parecer sobre tratamento de solo']],
    ],
  },
  en: {
    titulo: 'Services', desc: 'Geotechnical design, site management and supervision, technical reports and consulting for foundations, retaining structures, tunnels and ground treatment.',
    h1: 'Services', lead: 'SGE can join at the design stage, during construction, or when an existing structure has developed a problem.',
    grupos: [
      ['Design', 'Before construction', ['Foundations and underpinning', 'Retaining walls and anchored walls', 'Slope stabilisation', 'Excavations and tunnels in urban areas', 'Ground treatment', 'Foundations for bridges, viaducts and wind farms']],
      ['Management and supervision', 'During construction', ['Review of design and borehole data before work starts', 'Site visits with written reports', 'Monitoring of construction methods', 'Reading and assessment of instrumentation', 'Solutions for unforeseen site conditions', 'Training for tunnelling and geotechnical crews']],
      ['Reports and consulting', 'Once the structure is built', ['Safety reports on structures, foundations and retaining walls', 'Inspection of anchored walls: anchor corrosion and drainage condition', 'Static load tests on foundations', 'Technical opinions on ground treatment']],
    ],
  },
};

export const sobre = {
  pt: {
    titulo: 'Sobre', desc: 'A SGE reúne mais de quatro décadas de experiência em túneis, contenções, fundações, pontes e portos. Atende no Brasil e em Portugal.', h1: 'Sobre a SGE',
    lead: 'A SGE reúne mais de quatro décadas de obra em túneis, contenções e fundações, do metrô do Rio de Janeiro às cortinas atirantadas de uma mina no Pará.',
    p: ['SGE quer dizer Solução Gestão Engenharia. A empresa cuida da parte da obra que fica no solo: estuda o terreno, projeta, acompanha a execução e avalia estruturas prontas.', 'Boa parte dessa experiência vem de lugares apertados, com prédio vizinho, rua em uso, rio ou linha de trem ao lado. Nesses casos, a ordem da escavação pesa tanto quanto o cálculo.'],
    areasT: 'Experiência por especialidade',
    areas: [
      ['Túneis e escavações', 'tunel-2', 'Frente de escavação com tela de aço no piso', ['A experiência em túneis começa nos anos 1980, no metrô do Rio de Janeiro, e segue no metrô de São Paulo e nas rodovias da Serra do Mar. Em drenagem urbana, inclui os túneis do rio Joana, na região do Maracanã, e do córrego Sumaré e do rio Mackenzie, em São Paulo.', 'Hoje a SGE presta consultoria em um túnel coletor de esgoto na Grande São Paulo, escavado pelo método NATM.']],
      ['Contenções e encostas', 'mina-1', 'Cortina atirantada ao pé de um talude', ['Na ampliação de um edifício histórico em São Paulo, a SGE acompanhou a escavação, a concretagem da parede e a execução de 452 tirantes. Em uma mina no Pará, a consultoria abrange sete cortinas em cortes verticais.', 'O repertório tem ainda encostas de barragens e obras de emergência, como a contenção das margens do rio Tamanduateí, no centro de São Paulo.']],
      ['Fundações e reforço', 'estacao-1', 'Quatro estacas prontas no fundo da escavação', ['Doze prédios em Santos tiveram a fundação reforçada ainda nos anos 1980. Depois vieram parques eólicos na Bahia, o alargamento da Rodovia Anchieta e viadutos de acesso à Via Dutra, em Guarulhos.', 'Em uma estação de trem de São Paulo, a SGE acompanhou estacas feitas ao lado da linha.']],
      ['Pontes e portos', 'ponte-1', 'Bate-estacas sobre balsa no rio', ['A ponte de 336 metros no Rio de Janeiro teve estacas cravadas dentro do rio, a partir de balsas, e vigas fabricadas no próprio canteiro para vãos de 32 metros.', 'No porto de Santos, a experiência passa pela ampliação de terminais de carga e chega à consultoria da SGE na fundação de um cais, em 2024.']],
      ['Laudos e perícia', 'historico-2', 'Cabeça de tirante embutida no concreto', ['A SGE inspeciona cortinas atirantadas, avalia a segurança de fundações e contenções e emite parecer sobre tratamento de solo.', 'A formação em perícia judicial ajuda a escrever laudos que mostram o que foi visto, o que foi medido e como se chegou à conclusão.']],
    ],
    modoT: 'Como a SGE acompanha uma obra', modo: ['Antes de começar, a SGE confere o projeto e as sondagens. Com a obra em andamento, compara o que está sendo feito com o projeto, com as normas e com o solo que apareceu na escavação.', 'Se o terreno for diferente do previsto, o método é revisto. Cada visita técnica gera um relatório.'],
    formT: 'Formação técnica', form: [['1981', 'Engenharia Civil'], ['2017', 'Pós-graduação em Escavações Subterrâneas'], ['2020', 'Formação em Perícia Judicial'], ['2024', 'Pós-graduação em Fundações e Geotecnia em Áreas Urbanas']],
    foraT: 'Fora do Brasil', fora: 'A SGE atende em Portugal. A experiência internacional inclui a implantação do projeto de 16 pontes da estrada entre N’Zeto e Soyo, em Angola, e o acompanhamento técnico de contenções na Argentina.',
  },
  en: {
    titulo: 'About', desc: 'SGE brings together more than four decades of experience in tunnels, retaining walls, foundations, bridges and ports. Serving Brazil and Portugal.', h1: 'About SGE',
    lead: 'SGE brings together more than four decades of site experience in tunnels, retaining walls and foundations, from the Rio de Janeiro metro to the anchored walls of a mine in Pará.',
    p: ['SGE stands for Solução Gestão Engenharia (Solution, Management, Engineering). The company handles the part of a project that sits in the ground: it studies the soil, designs, follows construction and assesses existing structures.', 'Much of this experience comes from tight sites, with a building next door, a street in use, or a river or railway alongside. There, the order of excavation matters as much as the calculations.'],
    areasT: 'Experience by field',
    areas: [
      ['Tunnels and excavation', 'tunel-2', 'Excavation face with steel mesh on the floor', ['The tunnel experience starts in the 1980s on the Rio de Janeiro metro, then the São Paulo metro and the Serra do Mar highways. In urban drainage it includes the Joana river tunnel, near the Maracanã stadium, and the Sumaré and Mackenzie tunnels in São Paulo.', 'SGE is now consulting on a sewer tunnel in Greater São Paulo, excavated by the NATM method.']],
      ['Retaining walls and slopes', 'mina-1', 'Anchored wall at the foot of a slope', ['During the extension of a heritage building in São Paulo, SGE followed the excavation, the concreting of the wall and the installation of 452 ground anchors. At a mine in Pará, its consulting covers seven walls in vertical cuts.', 'The record also includes dam slopes and emergency works, such as holding the banks of the Tamanduateí river in central São Paulo.']],
      ['Foundations and underpinning', 'estacao-1', 'Four finished piles at the bottom of the excavation', ['Twelve buildings in Santos had their foundations strengthened back in the 1980s. Wind farms in Bahia followed, along with the widening of the Anchieta highway and viaducts leading to the Dutra highway in Guarulhos.', 'At a São Paulo railway station, SGE followed the installation of piles right beside the line.']],
      ['Bridges and ports', 'ponte-1', 'Pile-driving rig on a barge in the river', ['The 336-metre bridge in Rio de Janeiro had piles driven in the river from barges, and beams cast on site for 32-metre spans.', 'At the port of Santos, the experience runs from cargo terminal expansions to SGE’s consulting on a quay foundation in 2024.']],
      ['Reports and expert opinions', 'historico-2', 'Anchor head set into the concrete', ['SGE inspects anchored walls, assesses the safety of foundations and retaining structures, and gives technical opinions on ground treatment.', 'Training in forensic engineering for the courts helps in writing reports that show what was seen, what was measured and how the conclusion was reached.']],
    ],
    modoT: 'How SGE follows a project', modo: ['Before work starts, SGE checks the design and the borehole logs. During construction, it compares the work with the design, the standards and the soil actually found in the excavation.', 'If the ground differs from what was expected, the method is reviewed. Every technical visit produces a report.'],
    formT: 'Technical training', form: [['1981', 'Civil Engineering'], ['2017', 'Postgraduate studies in Underground Excavation'], ['2020', 'Training as a court-appointed expert'], ['2024', 'Postgraduate studies in Foundations and Geotechnics in Urban Areas']],
    foraT: 'Outside Brazil', fora: 'SGE serves clients in Portugal. Its international experience includes the start-up of the 16-bridge project on the road between N’Zeto and Soyo, in Angola, and technical supervision of retaining works in Argentina.',
  },
};

export const contato = {
  pt: { titulo: 'Contato', desc: 'E-mail, telefone e WhatsApp da SGE Engenharia no Brasil e em Portugal.', h1: 'Contato', lead: 'Para pedir um orçamento, conte onde fica a obra, em que fase está e o que precisa ser resolvido. Sondagens e projetos ajudam a responder mais rápido.', email: 'E-mail' },
  en: { titulo: 'Contact', desc: 'Email, phone and WhatsApp for SGE Engenharia in Brazil and Portugal.', h1: 'Contact', lead: 'To request a quote, tell us where the project is, what stage it has reached and what needs solving. Borehole logs and drawings help us answer faster.', email: 'Email' },
};
export const obrasPag = {
  pt: { titulo: 'Obras', desc: 'Obras de contenção, fundação, túnel e tratamento de solo com participação da SGE Engenharia.', h1: 'Obras', lead: 'Os nomes dos clientes foram omitidos.' },
  en: { titulo: 'Projects', desc: 'Retaining wall, foundation, tunnel and ground treatment projects involving SGE Engenharia.', h1: 'Projects', lead: 'Client names have been withheld.' },
};

const consultoria = { pt: 'Consultoria geotécnica', en: 'Geotechnical consulting' };
export const obras = [
  { grupo: 'ind', slug: { pt: 'contencoes-em-mina', en: 'mine-retaining-walls' }, fotos: ['mina-3', 'mina-1', 'mina-2'], periodo: '2023–2025', local: { pt: 'Pará, Brasil', en: 'Pará, Brazil' }, papel: consultoria,
    tipo: { pt: 'Mineração', en: 'Mining' },
    pt: { t: 'Contenções em área de mineração', r: 'Consultoria sobre sete cortinas atirantadas em cortes verticais.', s: 'A implantação de um transportador de minério exigiu cortes verticais em taludes naturais. Sete cortinas atirantadas seguram o terreno.', f: 'A SGE fez visitas técnicas à mina, analisou inspeções e ensaios de tirantes e entregou relatórios à equipe de engenharia.', alt: ['Cortina atirantada extensa ao pé de uma encosta com mata', 'Cortina de concreto projetado com tirantes na base de um talude com vegetação', 'Placa e barra de um tirante sobre concreto projetado'] },
    en: { t: 'Retaining walls at a mining site', r: 'Consulting on seven anchored walls in vertical cuts.', s: 'Installing an ore conveyor required vertical cuts in natural slopes. Seven anchored walls hold the ground back.', f: 'SGE visited the mine, analysed inspections and anchor tests, and reported to the engineering team.', alt: ['Long anchored wall at the foot of a forested hillside', 'Sprayed-concrete anchored wall at the foot of a green slope', 'Plate and bar of a ground anchor on sprayed concrete'] } },
  { grupo: 'ind', slug: { pt: 'ponte-de-siderurgica', en: 'steel-mill-bridge' }, fotos: ['ponte-5', 'ponte-3', 'ponte-1', 'ponte-4'], periodo: '2007–2009', local: { pt: 'Rio de Janeiro, RJ', en: 'Rio de Janeiro, Brazil' },
    papel: { pt: 'Direção técnica', en: 'Technical direction' }, tipo: { pt: 'Indústria siderúrgica', en: 'Steel industry' },
    pt: { t: 'Ponte de 336 metros para uma siderúrgica', r: 'Estacas cravadas dentro do rio e vigas pré-moldadas no canteiro.', s: 'O acesso à siderúrgica pedia uma ponte de 336 metros de comprimento e 20,30 metros de largura, com fundação dentro do leito do rio.', f: 'As estacas de concreto e as tubadas metálicas foram cravadas a partir de balsas. As vigas saíam de um pátio de pré-moldados montado no próprio canteiro e eram lançadas em vãos de 32 metros.', alt: ['Ponte em construção sobre o rio, com vigas apoiadas nos pilares e guindaste em balsa', 'Vista aérea da ponte sobre o rio', 'Bate-estacas sobre balsa cravando estacas no rio', 'Treliça de lançamento de vigas no canteiro'] },
    en: { t: 'A 336-metre bridge for a steel mill', r: 'Piles driven in the river and beams precast on site.', s: 'Access to the steel mill called for a bridge 336 metres long and 20.3 metres wide, with foundations in the river bed.', f: 'Concrete piles and steel tubular piles were driven from barges. The beams came from a precasting yard set up on site and were launched over 32-metre spans.', alt: ['Bridge under construction over the river, with beams on the piers and a crane on a barge', 'Aerial view of the bridge across the river', 'Pile-driving rig on a barge in the river', 'Beam-launching truss at the site'] } },
  { grupo: 'ind', slug: { pt: 'cais-em-santos', en: 'santos-quay' }, fotos: ['cais-1'], arquivo: 2010, periodo: '2024', local: { pt: 'Santos, SP', en: 'Santos, Brazil' }, papel: consultoria, tipo: { pt: 'Terminal portuário', en: 'Port terminal' },
    pt: { t: 'Fundação de cais em terminal portuário', r: 'Consultoria na reabilitação da fundação de um cais.', s: 'Um cais em Santos precisava de novas estacas para reabilitar a fundação.', f: 'A SGE analisou o projeto, conferiu os dados das sondagens e acompanhou a metodologia de execução das estacas.', alt: ['Instalação de estaca junto à água, com navio e tanques ao fundo'] },
    en: { t: 'Quay foundation at a port terminal', r: 'Consulting on the rehabilitation of a quay foundation.', s: 'A quay in Santos needed new piles to rehabilitate its foundation.', f: 'SGE reviewed the design, checked the borehole data and followed the pile installation method.', alt: ['Pile installation at the waterside, with a ship and storage tanks behind'] } },
  { grupo: 'ind', slug: { pt: 'contencao-em-complexo-empresarial', en: 'business-complex-retaining-wall' }, fotos: ['complexo-1', 'complexo-2', 'complexo-3'], periodo: '2021–2023', local: { pt: 'São Paulo, SP', en: 'São Paulo, Brazil' }, papel: consultoria, tipo: { pt: 'Edifício comercial', en: 'Commercial building' },
    pt: { t: 'Contenção em complexo empresarial', r: 'Reforço de cortina atirantada ao lado de prédios em uso.', s: 'A cortina atirantada de um complexo empresarial precisou de reforço, com pouco espaço entre a parede e os prédios.', f: 'A SGE acompanhou a execução dos novos tirantes. Depois, estudou as estacas e a fundação de uma estrutura metálica prevista ao pé da contenção.', alt: ['Andaimes entre a contenção e o prédio', 'Armadura densa do reforço da parede', 'Andaimes e vigas no espaço estreito junto à parede'] },
    en: { t: 'Retaining wall at a business complex', r: 'Strengthening an anchored wall beside occupied buildings.', s: 'The anchored wall of a business complex needed strengthening, with little room between the wall and the buildings.', f: 'SGE followed the installation of the new anchors. It then studied the piles and foundation of a steel structure planned at the foot of the wall.', alt: ['Scaffolding between the retaining wall and the building', 'Dense reinforcement for the strengthened wall', 'Scaffolding and beams in the narrow space beside the wall'] } },
  { grupo: 'solo', slug: { pt: 'tratamento-de-solo-jet-grouting', en: 'jet-grouting-ground-treatment' }, antigo: { pt: 'solo-sob-centro-de-tecnologia', en: 'data-centre-ground-treatment' }, fotos: ['jet-1'], periodo: '2018', local: { pt: 'Rio de Janeiro, RJ', en: 'Rio de Janeiro, Brazil' }, papel: { pt: 'Direção técnica', en: 'Technical direction' }, tipo: { pt: 'Saneamento', en: 'Sanitation' },
    pt: { t: 'Tratamento de solo pelo sistema Jet Grouting', r: 'Colunas de solo-cimento para reforçar o terreno de um túnel.', s: 'Em uma obra de saneamento no Rio de Janeiro, o terreno em volta do túnel precisava ganhar resistência para a escavação avançar com segurança.', f: 'O trabalho incluiu a responsabilidade técnica e o controle da produção. No Jet Grouting, a calda de cimento entra no terreno sob alta pressão e se mistura ao solo. O resultado são colunas mais resistentes, que também reduzem a passagem de água.', alt: ['Montagem com perfuratriz de Jet Grouting em teste de jato e poço com armação de aço'] },
    en: { t: 'Ground treatment by jet grouting', r: 'Soil-cement columns to strengthen the ground around a tunnel.', s: 'On a sanitation project in Rio de Janeiro, the ground around the tunnel had to gain strength so that excavation could advance safely.', f: 'The work included technical responsibility and production control. In jet grouting, cement grout enters the ground at high pressure and mixes with the soil. The result is stronger columns that also reduce water flow.', alt: ['Composite of a jet grouting rig during a jet test and a shaft with steel reinforcement'] } },
  { grupo: 'solo', slug: { pt: 'injecao-de-claquagem-em-area-industrial', en: 'claquage-grouting-industrial-area' }, fotos: ['claquagem-1'], ilustrativa: true, periodo: '2017', local: { pt: 'Bahia, Brasil', en: 'Bahia, Brazil' }, papel: { pt: 'Direção técnica', en: 'Technical direction' }, tipo: { pt: 'Indústria', en: 'Industry' },
    pt: { t: 'Tratamento em área operacional industrial através de injeção de claquagem', r: 'Reforço do solo sob o piso, dentro da área de operação.', s: 'O solo sob uma área operacional industrial precisava de reforço. O espaço era interno, com painéis e equipamentos próximos aos pontos de injeção.', f: 'Na claquagem, a calda de cimento é injetada sob pressão por furos no piso. Ela abre pequenas fissuras no solo, preenche esses espaços e comprime o terreno em volta. A pressão e o volume são controlados em cada ponto.', alt: ['Imagem ilustrativa de injeção de solo ao lado de painéis elétricos'] },
    en: { t: 'Ground treatment in an industrial operating area by claquage grouting', r: 'Strengthening the soil under the floor, inside the operating area.', s: 'The soil beneath an industrial operating area needed strengthening. The space was indoors, with panels and equipment close to the injection points.', f: 'In claquage (hydrofracture) grouting, cement grout is injected under pressure through holes in the floor. It opens small fissures in the soil, fills them and compresses the ground around them. Pressure and volume are controlled at each point.', alt: ['Illustrative image of ground injection beside electrical panels'] } },
  { grupo: 'infra', slug: { pt: 'tunel-gaivota', en: 'gaivota-tunnel' }, antigo: { pt: 'tunel-coletor-de-esgoto', en: 'sewer-tunnel' }, fotos: ['gaivota-1'], periodo: '2025–2026', local: { pt: 'São Paulo, SP', en: 'São Paulo, Brazil' }, papel: consultoria, tipo: { pt: 'Drenagem urbana', en: 'Urban drainage' },
    pt: { t: 'Túnel Gaivota', r: 'Túneis-reservatório escavados em NATM para conter cheias.', s: 'O reservatório fica sob uma área urbana de São Paulo e guarda a água das chuvas fortes. É formado por um poço e dois túneis, em terreno com areia, cascalho e água perto da superfície.', f: 'A SGE acompanha a escavação e analisa as medições de deslocamento do túnel. A obra segue o NATM, método em que o terreno é estabilizado aos poucos, a cada avanço.', alt: ['Frente de escavação do túnel, com equipe e arcos de concreto projetado'] },
    en: { t: 'Gaivota Tunnel', r: 'Reservoir tunnels excavated by NATM for flood control.', s: 'The reservoir sits beneath an urban area of São Paulo and stores water from heavy rain. It consists of a shaft and two tunnels, in ground with sand, gravel and water close to the surface.', f: 'SGE follows the excavation and analyses the tunnel displacement readings. The work follows NATM, a method that stabilises the ground step by step with each advance.', alt: ['Tunnel excavation face with crew and sprayed-concrete arches'] } },
  { grupo: 'infra', slug: { pt: 'fundacao-de-estacao', en: 'railway-station-foundation' }, fotos: ['estacao-1', 'estacao-2', 'estacao-3'], periodo: '2025', local: { pt: 'São Paulo, SP', en: 'São Paulo, Brazil' }, papel: consultoria, tipo: { pt: 'Transporte ferroviário', en: 'Railway' },
    pt: { t: 'Fundação em estação de trem', r: 'Acompanhamento das estacas ao lado da linha férrea.', s: 'A obra em uma estação de trem exigiu estacas novas ao lado da linha.', f: 'A SGE avaliou o projeto e as sondagens, visitou a obra e acompanhou a execução da fundação. Os ensaios de integridade verificaram o concreto das estacas.', alt: ['Quatro estacas prontas no fundo da escavação', 'Cabeça de estaca com barras de aço', 'Técnico faz ensaio de integridade em uma estaca'] },
    en: { t: 'Railway station foundation', r: 'Following pile installation beside the railway line.', s: 'Work at a railway station called for new piles beside the line.', f: 'SGE assessed the design and borehole data, visited the site and followed the foundation work. Integrity tests checked the concrete in the piles.', alt: ['Four finished piles at the bottom of the excavation', 'Pile head with steel bars', 'Technician running an integrity test on a pile'] } },
  { grupo: 'patr', slug: { pt: 'escavacao-em-edificio-historico', en: 'heritage-building-excavation' }, fotos: ['historico-3', 'historico-1', 'historico-2'], periodo: '2020–2022', local: { pt: 'São Paulo, SP', en: 'São Paulo, Brazil' }, papel: { pt: 'Acompanhamento técnico de obra', en: 'Technical site supervision' }, tipo: { pt: 'Patrimônio histórico', en: 'Heritage' },
    pt: { t: 'Escavação junto a edifício histórico', r: 'Novo subsolo de 6.845 m² em argila que perde resistência com água.', s: 'A ampliação de um edifício histórico pôs 6.845 m² abaixo do nível da rua. O terreno é de argila porosa, que pode ceder de repente quando encharca.', f: 'A SGE acompanhou a escavação e as contenções atirantadas ao redor da obra, com relatórios por etapa.', alt: ['Contenção atirantada em concreto ao pé da fachada do edifício histórico', 'Parede de contenção em execução na escavação', 'Cabeça de tirante embutida no concreto'] },
    en: { t: 'Excavation beside a heritage building', r: 'A new 6,845 m² basement in clay that weakens when wet.', s: 'The extension of a heritage building placed 6,845 m² below street level. The ground is porous clay, which can collapse suddenly when soaked.', f: 'SGE followed the excavation and the anchored walls around it, with reports at each stage.', alt: ['Anchored concrete retaining wall at the foot of the heritage building', 'Retaining wall under construction in the excavation', 'Anchor head set into the concrete'] } },
];
