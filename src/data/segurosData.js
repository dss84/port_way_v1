// src/data/segurosData.js

const segurosData = [
  // Seguros Pessoais
  {
    id: 1,
    nome: "Seguro Auto",
    slug: "auto",
    categoria: "pessoais",
    categoriaLabel: "Pessoal",
    descricao:
      "Proteção completa para seu veículo contra acidentes, roubo, furto e danos a terceiros, garantindo sua tranquilidade no dia a dia. Inclui coberturas para colisões, danos a terceiros, e serviços de assistência 24 horas.",
    features: [
      "Cobertura Total",
      "Assistência 24h",
      "Carro Reserva",
      "Cobertura para Vidros",
      "Serviço de Guincho",
    ],
    gradient: "linear-gradient(135deg, #3B82F6, #1E40AF)",
    icon: "IconCar",
    detalhesCompletos:
      "Nosso Seguro Auto oferece a proteção que você precisa para seu veículo. Com diversas opções de cobertura, você pode personalizar seu seguro para incluir proteção contra roubo e furto, colisões, incêndio, danos a terceiros, e até mesmo assistência 24 horas com guincho, chaveiro e troca de pneus. Temos planos para carros de passeio, utilitários, motos e veículos de luxo. Consulte nossos especialistas para encontrar o plano ideal para você e seu patrimônio.",
  },
  {
    id: 2,
    nome: "Seguro Residencial",
    slug: "residencial",
    categoria: "pessoais",
    categoriaLabel: "Pessoal",
    descricao:
      "Segurança para seu lar contra incêndio, roubo, danos elétricos e responsabilidade civil, protegendo seu maior patrimônio.",
    features: [
      "Proteção Residencial",
      "Cobertura Elétrica",
      "Responsabilidade Civil Familiar",
      "Danos por Água",
      "Perda de Aluguel",
    ],
    gradient: "linear-gradient(135deg, #10B981, #047857)",
    icon: "IconHome",
    detalhesCompletos:
      "O Seguro Residencial da Way Seguros garante a tranquilidade para você e sua família. Proteja sua casa contra incêndio, explosão, fumaça, queda de raios, roubo ou furto de bens, danos elétricos, vendaval, e responsabilidade civil familiar. Além das coberturas básicas, oferecemos serviços de assistência 24 horas, como chaveiro, encanador, eletricista, e consertos de eletrodomésticos, para que você tenha sempre o suporte necessário em emergências.",
  },
  {
    id: 3,
    nome: "Seguro de Vida",
    slug: "vida",
    categoria: "pessoais",
    categoriaLabel: "Pessoal",
    descricao:
      "Tranquilidade para sua família com cobertura em caso de morte, invalidez e doenças graves, garantindo o futuro de quem você ama.",
    features: [
      "Proteção Familiar",
      "Cobertura Invalidez Permanente",
      "Doenças Graves",
      "Diárias por Incapacidade Temporária",
      "Assistência Funeral",
    ],
    gradient: "linear-gradient(135deg, #EF4444, #DC2626)",
    icon: "IconHeart",
    detalhesCompletos:
      "O Seguro de Vida é um investimento no futuro e na segurança de quem você ama. Nossos planos oferecem coberturas para morte natural ou acidental, invalidez permanente total ou parcial, e diagnósticos de doenças graves. É uma forma de garantir que seus beneficiários terão suporte financeiro em momentos difíceis, permitindo que mantenham seu padrão de vida e honrem seus compromissos. Personalize seu plano com diárias por internação hospitalar ou incapacidade temporária, e assistência funeral.",
  },
  {
    id: 4,
    nome: "Planos de Saúde",
    slug: "saude",
    categoria: "pessoais",
    categoriaLabel: "Pessoal",
    descricao:
      "Viaje com segurança com cobertura médica, bagagem e cancelamento de viagem, sem preocupações com imprevistos.",
    features: [
      "Cobertura Médica Hospitalar",
      "Proteção de Bagagem",
      "Cancelamento de Viagem",
      "Assistência Odontológica",
      "Repatriação",
    ],
    gradient: "linear-gradient(135deg, #8B5CF6, #7C3AED)",
    icon: "IconPlane",
    detalhesCompletos:
      "Seja a lazer ou a trabalho, o Seguro Viagem da Way Seguros é seu companheiro ideal. Tenha cobertura para despesas médicas e hospitalares, extravio ou danos à bagagem, cancelamento ou interrupção de viagem, e assistência jurídica no exterior. Nossos planos são adaptáveis para viagens nacionais e internacionais, com opções para viagens em família, de aventura, ou corporativas. Viaje com a certeza de que terá suporte em qualquer emergência, em qualquer lugar do mundo.",
  },
  {
    id: 5,
    nome: "Consórcio",
    slug: "consorcio",
    categoria: "pessoais",
    categoriaLabel: "Pessoal",
    descricao:
      "Cuidado completo com sua saúde através de planos médicos e hospitalares de qualidade, garantindo acesso aos melhores serviços.",
    features: [
      "Planos Médicos",
      "Rede Hospitalar Abrangente",
      "Cobertura Nacional/Internacional",
      "Consultas e Exames",
      "Atendimento de Urgência",
    ],
    gradient: "linear-gradient(135deg, #06B6D4, #0891B2)",
    icon: "IconHealth",
    detalhesCompletos:
      "Invista na sua saúde e bem-estar com o Seguro Saúde da Way Seguros. Oferecemos uma variedade de planos que se encaixam nas suas necessidades e no seu orçamento, com acesso a uma ampla rede credenciada de médicos, hospitais e laboratórios. Tenha cobertura para consultas, exames, internações, cirurgias e tratamentos, garantindo a você e sua família um atendimento de qualidade sempre que precisarem. Planos individuais, familiares e empresariais disponíveis.",
  },
  {
    id: 6,
    nome: "Seguro Bike",
    slug: "bike",
    categoria: "pessoais",
    categoriaLabel: "Pessoal",
    descricao:
      "Proteção para sua bicicleta contra roubo, furto e acidentes, para você pedalar com mais segurança e tranquilidade.",
    features: [
      "Roubo e Furto",
      "Danos Acidentais",
      "Assistência 24h",
      "Responsabilidade Civil",
      "Cobertura para Acessórios",
    ],
    gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
    icon: "IconBike",
    detalhesCompletos:
      "Para os amantes das duas rodas, o Seguro Bike da Way Seguros oferece a proteção ideal. Cubra sua bicicleta contra roubo e furto qualificado, danos acidentais, incêndio, e até mesmo responsabilidade civil por danos causados a terceiros. Inclui também assistência 24 horas para reparos e transporte da bike. Seja para uso recreativo, esporte ou transporte, pedale com a confiança de que sua bike está protegida.",
  },
  //   {
  //     id: 7,
  //     nome: "Seguro Pet",
  //     slug: "pet",
  //     categoria: "pessoais",
  //     categoriaLabel: "Pessoal",
  //     descricao:
  //       "Cuidado veterinário completo para seu animal de estimação, garantindo a saúde e o bem-estar do seu companheiro.",
  //     features: [
  //       "Consultas Veterinárias",
  //       "Cirurgias",
  //       "Internações",
  //       "Exames Laboratoriais",
  //       "Assistência 24h",
  //     ],
  //     gradient: "linear-gradient(135deg, #EC4899, #DB2777)",
  //     icon: "IconPet",
  //     detalhesCompletos:
  //       "Seu pet é parte da família e merece o melhor cuidado. O Seguro Pet da Way Seguros oferece planos de saúde e assistência para cães e gatos, cobrindo consultas veterinárias, exames, cirurgias, internações e medicamentos. Tenha acesso a uma rede de clínicas e hospitais veterinários credenciados, além de serviços como adestramento, taxi dog, e hospedagem. Cuide da saúde do seu melhor amigo com carinho e responsabilidade.",
  //   },

  // Seguros Empresariais
  {
    id: 8,
    nome: "Seguro Empresarial",
    slug: "empresarial",
    categoria: "empresariais",
    categoriaLabel: "Empresarial",
    descricao:
      "Proteção completa para seu negócio contra riscos operacionais e responsabilidades, garantindo a continuidade das suas operações.",
    features: [
      "Proteção Patrimonial",
      "Responsabilidade Civil",
      "Lucros Cessantes",
      "Danos Elétricos",
      "Roubo e Furto Qualificado",
    ],
    gradient: "linear-gradient(135deg, #374151, #111827)",
    icon: "IconBuilding",
    detalhesCompletos:
      "O Seguro Empresarial da Way Seguros oferece uma cobertura abrangente para proteger sua empresa de diversos riscos. De pequenas lojas a grandes indústrias, temos planos personalizáveis que cobrem incêndio, explosão, desmoronamento, roubo e furto qualificado, danos elétricos, vendaval, e responsabilidade civil. Além disso, você pode incluir cobertura para lucros cessantes, garantindo que sua empresa continue recebendo receitas mesmo em caso de paralisação. Proteja seu investimento e garanta a estabilidade do seu negócio.",
  },
  //   {
  //     id: 9,
  //     nome: "Seguro D&O",
  //     slug: "do",
  //     categoria: "empresariais",
  //     categoriaLabel: "Empresarial",
  //     descricao:
  //       "Proteção para diretores e administradores contra ações judiciais, garantindo segurança para a gestão da sua empresa.",
  //     features: [
  //       "Proteção Executivos",
  //       "Cobertura Judicial",
  //       "Defesa Legal",
  //       "Custos de Imagem",
  //       "Perdas Financeiras",
  //     ],
  //     gradient: "linear-gradient(135deg, #1F2937, #374151)",
  //     icon: "IconShield",
  //     detalhesCompletos:
  //       "O Seguro D&O (Directors & Officers) protege o patrimônio pessoal de diretores, administradores e conselheiros de empresas contra processos judiciais ou administrativos decorrentes de atos de gestão. Garante o pagamento de custas judiciais, honorários advocatícios e indenizações, mesmo em casos de alegações infundadas. Essencial para empresas de todos os portes que buscam blindar seus executivos e atrair talentos para posições de liderança.",
  //   },
  {
    id: 10,
    nome: "Seguro Frota",
    slug: "frota",
    categoria: "empresariais",
    categoriaLabel: "Empresarial",
    descricao:
      "Proteção para frotas de veículos comerciais e empresariais, otimizando a gestão de riscos e custos da sua empresa.",
    features: [
      "Gestão de Frota Centralizada",
      "Cobertura Total",
      "Assistência 24h",
      "Danos a Terceiros",
      "Reparo Rápido",
    ],
    gradient: "linear-gradient(135deg, #059669, #047857)",
    icon: "IconTruck",
    detalhesCompletos:
      "O Seguro Frota da Way Seguros é a solução ideal para empresas que possuem múltiplos veículos. Com uma única apólice, você simplifica a gestão de seguros da sua frota, sejam carros, motos, caminhões ou máquinas agrícolas. Oferecemos coberturas personalizadas para colisão, incêndio, roubo e furto, danos a terceiros, e assistência 24 horas. Reduza custos, otimize processos e garanta a proteção contínua dos seus ativos móveis.",
  },
  //   {
  //     id: 11,
  //     nome: "Seguro Cyber",
  //     slug: "cyber",
  //     categoria: "empresariais",
  //     categoriaLabel: "Empresarial",
  //     descricao:
  //       "Proteção contra ataques cibernéticos e vazamento de dados, essencial na era digital para a segurança da sua informação.",
  //     features: [
  //       "Proteção Digital",
  //       "Recuperação de Dados",
  //       "Suporte Técnico Especializado",
  //       "Notificação de Incidentes",
  //       "Responsabilidade por Vazamento",
  //     ],
  //     gradient: "linear-gradient(135deg, #7C3AED, #5B21B6)",
  //     icon: "IconCyber",
  //     detalhesCompletos:
  //       "Na era digital, a segurança cibernética é primordial. O Seguro Cyber da Way Seguros protege sua empresa contra os riscos de ataques cibernéticos, vazamento de dados, ransomware e outras ameaças digitais. Cobre custos de investigação forense, recuperação de dados, interrupção de negócios, responsabilidade por vazamento de dados, e despesas de notificação e relações públicas. Garanta a continuidade das suas operações e a confiança dos seus clientes com um seguro robusto contra riscos cibernéticos.",
  //   },

  // Seguros Especiais
  {
    id: 12,
    nome: "Seguro Garantia",
    slug: "garantia",
    categoria: "especiais",
    categoriaLabel: "Especial",
    descricao:
      "Garantia para contratos e licitações públicas e privadas, substituindo fianças bancárias e cauções.",
    features: [
      "Licitações Públicas",
      "Contratos Privados",
      "Performance Bond",
      "Retenção de Pagamento",
      "Adiantamento de Pagamento",
    ],
    gradient: "linear-gradient(135deg, #DC2626, #991B1B)",
    icon: "IconContract",
    detalhesCompletos:
      "O Seguro Garantia é uma alternativa inteligente e econômica às fianças bancárias e cauções. Ele assegura o cumprimento de contratos, tanto em licitações públicas quanto em contratos privados, e também pode ser usado para garantir o cumprimento de obrigações em processos judiciais (garantia judicial). Com ele, sua empresa não compromete o capital de giro, mantém o limite de crédito bancário e agiliza a participação em concorrências. Garanta a performance dos seus contratos com segurança e flexibilidade.",
  },
  //   {
  //     id: 13,
  //     nome: "Seguro Rural",
  //     slug: "rural",
  //     categoria: "especiais",
  //     categoriaLabel: "Especial",
  //     descricao:
  //       "Proteção para propriedades rurais, plantações e animais, garantindo a segurança do agronegócio.",
  //     features: [
  //       "Proteção Agrícola",
  //       "Cobertura Pecuária",
  //       "Fenômenos Climáticos",
  //       "Máquinas Agrícolas",
  //       "Benfeitorias Rurais",
  //     ],
  //     gradient: "linear-gradient(135deg, #65A30D, #4D7C0F)",
  //     icon: "IconFarm",
  //     detalhesCompletos:
  //       "O agronegócio é vital para a economia, e o Seguro Rural da Way Seguros foi desenvolvido para proteger os produtores contra as adversidades. Cobrimos perdas de safra causadas por fenômenos climáticos (chuva excessiva, seca, geada, granizo), doenças e pragas, além de proteção para rebanhos, máquinas agrícolas e benfeitorias rurais. Garanta a sua produção e o seu investimento no campo com um seguro adaptado às particularidades do setor agrícola e pecuário.",
  //   },
  // {
  //   id: 14,
  //   nome: "Seguro Transporte",
  //   slug: "transporte",
  //   categoria: "especiais",
  //   categoriaLabel: "Especial",
  //   descricao:
  //     "Proteção para cargas durante o transporte nacional e internacional, garantindo a entrega segura da sua mercadoria.",
  //   features: [
  //     "Transporte Nacional",
  //     "Cargas Internacionais",
  //     "Cobertura Total da Carga",
  //     "Roubo e Furto da Carga",
  //     "Acidentes Rodoviários",
  //   ],
  //   gradient: "linear-gradient(135deg, #0891B2, #0E7490)",
  //   icon: "IconShip",
  //   detalhesCompletos:
  //     "O Seguro de Transporte da Way Seguros protege sua carga desde a origem até o destino final, seja por via terrestre, marítima ou aérea. Oferecemos cobertura para perdas e danos à mercadoria em decorrência de acidentes, roubo, furto qualificado, extravio, e outros riscos inerentes ao transporte. Com planos para transportadores e embarcadores, garantimos a segurança da sua mercadoria e a tranquilidade para suas operações logísticas, em todo o território nacional e no exterior.",
  // },
  {
    id: 15,
    nome: "Previdência Privada",
    slug: "previdencia",
    categoria: "especiais",
    categoriaLabel: "Especial",
    descricao:
      "Planejamento financeiro para sua aposentadoria e futuro, com benefícios fiscais e rentabilidade para seus objetivos.",
    features: [
      "Aposentadoria Programada",
      "Planejamento Fiscal",
      "Rentabilidade Competitiva",
      "Portabilidade",
      "Sucessão Patrimonial Facilitada",
    ],
    gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
    icon: "IconPiggy",
    detalhesCompletos:
      "A Previdência Privada é uma ferramenta essencial para construir um futuro financeiro seguro e tranquilo. Com a Way Seguros, você pode planejar sua aposentadoria, garantir a educação dos seus filhos, ou realizar outros grandes projetos de vida. Escolha entre diferentes perfis de investimento e regimes tributários (PGBL ou VGBL), aproveitando os benefícios fiscais e a possibilidade de portabilidade. Construa seu patrimônio com disciplina e a segurança de uma empresa sólida.",
  },
  {
    id: 16,
    nome: "Seguro Náutico",
    slug: "nautico",
    categoria: "especiais",
    categoriaLabel: "Especial",
    descricao:
      "Proteção para embarcações de recreio e comerciais, garantindo segurança na navegação e tranquilidade no mar.",
    features: [
      "Cobertura para Embarcações",
      "Avaria Parcial",
      "Assistência e Salvamento",
      "Roubo e Furto",
      "Perda Total",
    ],
    gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
    icon: "IconPiggy",
    detalhesCompletos:
      "Navegue com segurança! O Seguro Náutico oferece proteção completa para embarcações de recreio e comerciais, cobrindo avarias parciais, perda total, roubo e furto, além de assistência e salvamento em caso de emergências no mar. Nossos planos são adaptáveis para diferentes tipos e tamanhos de embarcações, garantindo que você possa desfrutar do seu tempo na água com tranquilidade e proteção adequada.",
  },
  {
    id: 17,
    nome: "Seguro Aeronáutico",
    slug: "aeronautico",
    categoria: "especiais",
    categoriaLabel: "Especial",
    descricao:
      "Proteção para aeronaves particulares e comerciais, garantindo segurança no céu e tranquilidade para pilotos e proprietários.",
    features: [
      "Cobertura para Aeronaves",
      "Danos à Aeronave",
      "Responsabilidade Civil",
      "Seguro RETA",
    ],
    gradient: "linear-gradient(135deg, #F59E0B, #D97706)",
    icon: "IconPiggy",
    detalhesCompletos:
      "Voe com segurança! O Seguro Aeronáutico oferece proteção abrangente para aeronaves particulares e comerciais, cobrindo danos à aeronave, responsabilidade civil, e seguro RETA (Responsabilidade do Exploração de Transporte Aéreo). Nossos planos são personalizados para atender às necessidades específicas de pilotos e proprietários, garantindo tranquilidade durante suas operações aéreas.",
  },
];

export default segurosData;
