// router/index.js

import { createRouter, createWebHistory } from "vue-router";
import { generateMetaTags } from "@/utils/seo"; // Importa a função de SEO

const routes = [
  {
    path: "/",
    name: "Home",
    component: () => import("@/views/Home.vue"),
    meta: {
      ...generateMetaTags({
        title:
          "1Way Seguros - Escolha Inteligente Para Sua Proteção Patrimonial",
        description:
          "Encontre os melhores seguros para você e sua família. Cotação online, atendimento especializado e as principais seguradoras do Brasil.",
        keywords:
          "Florianopolis, Corretora de seguros, seguros online, cotação gratuita, 1Way Seguros",
        url: "/",
      }),
    },
  },
  {
    path: "/sobre",
    name: "About", // Assumindo 'About' para /sobre
    component: () => import("@/views/About.vue"),
    meta: {
      ...generateMetaTags({
        title: "Sobre Nós - Conheça a 1Way Seguros",
        description:
          "Saiba mais sobre a 1Way Seguros, nossa missão, valores e o compromisso em oferecer proteção e segurança para nossos clientes.",
        keywords: "sobre, quem somos, 1Way Seguros, corretora de seguros",
        url: "/sobre",
      }),
    },
  },
  {
    path: "/servicos", // Assumindo 'Services' para /servicos
    name: "Services",
    component: () => import("@/views/Services.vue"),
    meta: {
      ...generateMetaTags({
        title: "Nossos Serviços - Soluções Completas em Seguros",
        description:
          "Explore todos os tipos de seguro que a 1Way Seguros oferece: auto, residencial, vida, empresarial e muito mais. Proteção sob medida para suas necessidades.",
        keywords:
          "serviços, tipos de seguro, seguros automotivos, seguros residenciais, seguros de vida",
        url: "/servicos",
      }),
    },
  },
  {
    path: "/contato",
    name: "Contact", // Assumindo 'Contact' para /contato
    component: () => import("@/views/Contact.vue"),
    meta: {
      ...generateMetaTags({
        title: "Contato - Fale com a 1Way Seguros",
        description:
          "Entre em contato com a equipe da 1Way Seguros para tirar dúvidas, solicitar cotações ou obter suporte. Estamos à disposição para ajudar.",
        keywords: "contato, telefone, email, suporte seguros, atendimento",
        url: "/contato",
      }),
    },
  },
  {
    path: "/todos-seguros", // Conforme sua definição anterior
    name: "TodosSeguros",
    component: () => import("@/views/TodosSeguros.vue"),
    meta: {
      ...generateMetaTags({
        title: "1Way Seguros - Encontre Sua Proteção Ideal",
        description:
          "Confira a lista completa de todos os seguros disponíveis na 1Way Seguros. Opções para veículos, imóveis, pessoas e empresas.",
        keywords:
          "todos os seguros, lista de seguros, seguros completos, categorias de seguros",
        url: "/todos-seguros",
      }),
    },
  },
  {
    path: "/seguro/:id", // Rota dinâmica para detalhes de seguro
    name: "SeguroDetalhe",
    component: () => import("@/views/SeguroDetalhe.vue"),
    meta: {
      // Para esta rota, o título e descrição podem ser definidos dinamicamente dentro do componente
      // ou se basear em um valor padrão, ou serem passados via props se houver um loader de dados.
      // Por enquanto, usaremos um genérico, mas é ideal que o componente SeguroDetalhe o customize.
      ...generateMetaTags({
        title: "Detalhes do Seguro - 1Way Seguros",
        description:
          "Informações detalhadas sobre o tipo de seguro específico. Coberturas, benefícios e como contratar.",
        keywords: "detalhes do seguro, seguro específico, informações seguro",
        url: "/seguro/:id", // O ':id' será substituído dinamicamente
      }),
    },
  },
  {
    path: "/trabalhe-conosco",
    name: "Jobs",
    component: () => import("@/views/Jobs.vue"),
    meta: {
      ...generateMetaTags({
        title:
          "1Way Seguros - Trabalhe Conosco! Faça Parte da Equipe 1Way Seguros",
        description:
          "Venha trabalhar na 1Way Seguros! Confira nossas oportunidades de carreira e faça parte de uma equipe comprometida com excelência.",
        keywords:
          "trabalhe conosco, vagas, carreira, empregos seguros, 1Way Seguros",
        url: "/trabalhe-conosco",
      }),
    },
  },
  // Rota para a Política de Privacidade
  {
    path: "/politica-privacidade",
    name: "PrivacyPolicy",
    component: () => import("@/views/PrivacyPolicy.vue"),
    meta: {
      ...generateMetaTags({
        title: "Política de Privacidade - 1Way Seguros",
        description:
          "Leia nossa Política de Privacidade para entender como a 1Way Seguros coleta, usa e protege seus dados pessoais de acordo com a LGPD.",
        keywords:
          "política de privacidade, LGPD, proteção de dados, privacidade 1Way Seguros",
        url: "/politica-privacidade",
      }),
    },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
  // Configuração para rolar para o topo da página em cada navegação
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) {
      return savedPosition;
    } else {
      return { top: 0, behavior: "smooth" };
    }
  },
});

// Guardião de navegação para atualizar meta tags em cada rota
router.beforeEach((to, from, next) => {
  // Atualiza o título da página
  if (to.meta && to.meta.title) {
    document.title = to.meta.title;
  }

  // Remove meta tags antigas criadas pelo Vue Router para evitar duplicação
  const oldMetas = document.querySelectorAll(
    "meta[data-vue-router-controlled]"
  );
  oldMetas.forEach((meta) => meta.remove());

  // Adiciona as novas meta tags do 'meta' da rota
  if (to.meta && to.meta.meta) {
    to.meta.meta.forEach((metaData) => {
      const meta = document.createElement("meta");
      Object.keys(metaData).forEach((key) => {
        meta.setAttribute(key, metaData[key]);
      });
      // Adiciona um atributo de controle para identificá-las facilmente
      meta.setAttribute("data-vue-router-controlled", "");
      document.head.appendChild(meta);
    });
  }

  next();
});

export default router;
