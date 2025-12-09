<!-- src/App.vue -->
<template>
  <div id="app">
    <Header />
    <router-view />
    <Footer />
    <CookieConsent />


    <!-- Botão WhatsApp flutuante -->
    <a href="https://wa.me/554831120992?text=Ol%C3%A1%2C%20vim%20pelo%20site%20e%20gostaria%20de..." target="_blank"
      rel="noopener" class="whatsapp-float" aria-label="Fale conosco pelo WhatsApp">
      <i class="fa-brands fa-whatsapp"></i>
    </a>
  </div>
</template>

<style scoped>
/* Adicione ao seu main.css ou global.css */
.whatsapp-float {
  position: fixed;
  right: 40px;
  bottom: 40px;
  z-index: 9999;
  background: #25d366;
  color: #fff;
  width: 70px;
  height: 70px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.18);
  font-size: 2rem;
  transition: background 0.2s;
  text-decoration: none;
}

.whatsapp-float:hover {
  background: #128c7e;
  color: #fff;
}
</style>

<script setup>
import Header from './components/Header.vue';
import Footer from './components/Footer.vue';
import CookieConsent from './components/CookieConsent.vue';
</script>