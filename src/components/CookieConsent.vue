<template>
    <transition name="cookie-slide">
        <div v-if="showConsent" class="cookie-consent-overlay">
            <div class="cookie-consent-container">
                <div class="cookie-consent-content">
                    <!-- Título -->
                    <h3 class="cookie-title">
                        Consentimento de Cookies
                    </h3>

                    <!-- Texto -->
                    <p class="cookie-text">
                        Utilizamos cookies para melhorar sua experiência em nosso site, personalizar conteúdo e analisar nosso tráfego. 
                        Ao continuar navegando, você concorda com nossa 
                        <router-link :to="{ name: 'PrivacyPolicy' }"  class="cookie-link">
                            Política de Privacidade
                        </router-link>.
                    </p>

                    <!-- Botões de Ação -->
                    <div class="cookie-actions">
                        <button @click="acceptAll" class="btn-primary">
                            Aceitar Todos
                        </button>
                        <button @click="acceptNecessary" class="btn-secondary">
                            Apenas Necessários
                        </button>
                        <button @click="rejectAll" class="btn-reject">
                            Rejeitar Todos
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </transition>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { cookieManager } from '@/utils/cookieManager.js';

const showConsent = ref(false);

onMounted(() => {
    // Verifica se o usuário já deu consentimento
    if (!cookieManager.hasConsent()) {
        showConsent.value = true;
    }
});

const acceptAll = () => {
    cookieManager.setConsent({
        necessary: true,
        analytics: true,
        marketing: true,
        preferences: true
    });
    showConsent.value = false;
};

const acceptNecessary = () => {
    cookieManager.setConsent({
        necessary: true,
        analytics: false,
        marketing: false,
        preferences: false
    });
    showConsent.value = false;
};

const rejectAll = () => {
    cookieManager.setConsent({
        necessary: true, // Necessários sempre ficam true por questões legais
        analytics: false,
        marketing: false,
        preferences: false
    });
    showConsent.value = false;
};
</script>

<style scoped>
/* Overlay principal */
.cookie-consent-overlay {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(5px);
    z-index: 10000;
    padding: 20px;
    display: flex;
    justify-content: center;
    align-items: flex-end;
}

/* Container principal - MAIS RETANGULAR */
.cookie-consent-container {
    background: white;
    border-radius: 12px;
    box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.15);
    max-width: 1000px; /* Aumentado para ficar mais largo */
    width: 100%;
    overflow: hidden;
}

/* Conteúdo interno - LAYOUT HORIZONTAL */
.cookie-consent-content {
    padding: 25px 35px;
    display: grid;
    grid-template-columns: 1fr auto; /* Texto à esquerda, botões à direita */
    grid-template-rows: auto auto;
    gap: 20px;
    align-items: center;
}

/* Título */
.cookie-title {
    grid-column: 1 / -1; /* Ocupa toda a largura */
    margin: 0 0 10px 0;
    font-size: 22px;
    font-weight: 600;
    color: #2c3e50;
    text-align: left;
}

/* Texto */
.cookie-text {
    grid-column: 1;
    margin: 0;
    font-size: 15px;
    line-height: 1.5;
    color: #555;
    max-width: 600px; /* Limita a largura do texto */
}

/* Link da política */
.cookie-link {
    color: #3498db;
    text-decoration: none;
    font-weight: 500;
    transition: color 0.3s ease;
}

.cookie-link:hover {
    color: #2980b9;
    text-decoration: underline;
}

/* Área dos botões - ALINHADOS À DIREITA */
.cookie-actions {
    grid-column: 2;
    display: flex;
    gap: 12px;
    flex-wrap: nowrap;
    align-items: center;
}

/* Estilos dos botões */
.btn-primary,
.btn-secondary,
.btn-reject {
    padding: 12px 20px;
    border: none;
    border-radius: 6px;
    font-size: 14px;
    font-weight: 500;
    cursor: pointer;
    transition: all 0.3s ease;
    white-space: nowrap;
    min-width: 120px;
}

.btn-primary {
    background: #27ae60;
    color: white;
}

.btn-primary:hover {
    background: #229954;
    transform: translateY(-1px);
}

.btn-secondary {
    background: #f8f9fa;
    color: #495057;
    border: 1px solid #dee2e6;
}

.btn-secondary:hover {
    background: #e9ecef;
    transform: translateY(-1px);
}

.btn-reject {
    background: #e74c3c;
    color: white;
}

.btn-reject:hover {
    background: #c0392b;
    transform: translateY(-1px);
}

/* Animações */
.cookie-slide-enter-active,
.cookie-slide-leave-active {
    transition: all 0.4s cubic-bezier(0.25, 0.8, 0.25, 1);
}

.cookie-slide-enter-from {
    transform: translateY(100%);
    opacity: 0;
}

.cookie-slide-leave-to {
    transform: translateY(100%);
    opacity: 0;
}

/* Responsividade - TABLET */
@media (max-width: 768px) {
    .cookie-consent-overlay {
        padding: 15px;
    }

    .cookie-consent-content {
        grid-template-columns: 1fr; /* Uma coluna em mobile */
        gap: 15px;
        padding: 20px 25px;
    }

    .cookie-text {
        max-width: none;
    }

    .cookie-actions {
        grid-column: 1;
        justify-content: center;
        flex-wrap: wrap;
    }

    .btn-primary,
    .btn-secondary,
    .btn-reject {
        min-width: 100px;
        font-size: 13px;
        padding: 10px 16px;
    }
}

/* Responsividade - MOBILE */
@media (max-width: 480px) {
    .cookie-consent-overlay {
        padding: 10px;
    }

    .cookie-consent-content {
        padding: 20px;
    }

    .cookie-title {
        font-size: 20px;
        text-align: center;
    }

    .cookie-text {
        font-size: 14px;
        text-align: center;
    }

    .cookie-actions {
        flex-direction: column;
        width: 100%;
    }

    .btn-primary,
    .btn-secondary,
    .btn-reject {
        width: 100%;
        min-width: auto;
    }
}
</style>