<!-- src/views/Home.vue -->
<template>
  <div class="home-page">

    <Hero />
    <Services />
    <!-- <Portfolio /> -->
    <About />
    <Contact />
    <!-- Certifique-se de que o componente Footer, se existir, não está dentro de Home, mas em App.vue -->
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'; // Importe ref e onMounted para Composition API
import Hero from '../components/Hero.vue';
import About from '../components/About.vue';
import Services from '../components/Services.vue';
import Portfolio from '../components/Portfolio.vue';
import Contact from '../components/Contact.vue';

// Dados do Schema.org para descrever a sua empresa/site
const schemaData = ref({});

onMounted(() => {
  // Preencha o schemaData quando o componente for montado
  schemaData.value = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "InsuranceAgency", // Ou "Organization" se for mais genérico
    "name": "1Way Seguros",
    "description": "Corretora de seguros especializada em seguros auto, residencial, vida e empresarial. Cotação gratuita, atendimento especializado e as melhores seguradoras.",
    "url": "https://1wayseguros.com.br", // Substitua pelo seu domínio real
    "logo": "https://1wayseguros.com.br/wp-content/webp-express/webp-images/uploads/2022/09/Logo_WAY_SECUNDARIO_BRANCO-1-e1724091856186.png.webp", // Substitua pelo caminho do seu logo
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+55-48-31120992", // Seu telefone
      "contactType": "customer service",
      "email": "online@1wayseguros.com.br" // Seu e-mail
    },
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Rua Fúlvio Aducci, 627 – sala 405", // Seu endereço
      "addressLocality": "Florianópolis",
      "addressRegion": "SC",
      "postalCode": "88.075-001",
      "addressCountry": "BR"
    },
    "sameAs": [
      "https://facebook.com/1wayseguros", // Link para sua página no Facebook
      "https://instagram.com/1wayseguros", // Link para sua página no Instagram
      "https://linkedin.com/company/1wayseguros" // Link para sua página no LinkedIn
      // Adicione outras redes sociais relevantes
    ],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Catálogo de Seguros",
      "itemListElement": [
        {
          "@type": "OfferCatalog",
          "name": "Seguros para Veículos",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Seguro Auto"
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          "name": "Seguros para Imóveis",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Seguro Residencial"
              }
            }
          ]
        },
        {
          "@type": "OfferCatalog",
          "name": "Seguros Pessoais",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Service",
                "name": "Seguro de Vida"
              }
            }
          ]
        }
        // Adicione mais categorias de seguros conforme necessário
      ]
    }
  });
});
</script>

<style scoped>
/* Nenhum estilo específico para a div 'home-page' além do que já pode ter */
</style>