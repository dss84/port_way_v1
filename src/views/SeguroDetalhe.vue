<template>
    <div class="seguro-detalhe-page">
        <div class="container">
            <div v-if="seguro" class="seguro-content">
                <div class="seguro-header">
                    <!-- DEPOIS (novo): -->
                    <div class="seguro-detail-image">
                        <img :src="`/public/images/${seguro.slug}.png`" :alt="`Imagem ${seguro.nome}`" />
                    </div>
                    <h1>{{ seguro.nome }}</h1>
                    <p class="seguro-description-hero">{{ seguro.descricao }}</p>
                    <router-link to="/todos-seguros" class="back-link">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                            stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="19" y1="12" x2="5" y2="12"></line>
                            <polyline points="12 19 5 12 12 5"></polyline>
                        </svg>
                        Voltar para Todos os Seguros
                    </router-link>
                </div>

                <div class="seguro-details">
                    <h2>Conheça a Cobertura Completa</h2>
                    <p class="full-description">{{ seguro.detalhesCompletos }}</p>

                    <div class="features-grid">
                        <div v-for="feature in seguro.features" :key="feature" class="feature-item-detail">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                                stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                                <polyline points="22 4 12 14.01 9 11.01"></polyline>
                            </svg>
                            <span>{{ feature }}</span>
                        </div>
                    </div>
                </div>

                <div class="cta-section-detail">
                    <h2>Interessado neste seguro?</h2>
                    <p>Nossos especialistas estão prontos para te ajudar a personalizar seu plano.</p>
                    <router-link to="/contato" class="btn btn-primary btn-lg">
                        Solicitar Cotação
                    </router-link>
                </div>

            </div>
            <div v-else class="not-found">
                <h1>Seguro não encontrado.</h1>
                <p>A página que você procura não existe ou foi removida.</p>
                <router-link to="/todos-seguros" class="btn btn-primary">Voltar para todos os seguros</router-link>
            </div>
        </div>
    </div>
</template>

<script>
// src/views/SeguroDetalhe.vue
import segurosData from '../data/segurosData'; // Importa os dados centralizados

export default {
    name: 'SeguroDetalhe',
    // Removido: props: ['slug'], // Não precisamos mais desta prop
    data() {
        return {
            seguro: null, // O seguro a ser exibido
        };
    },
    created() {
        this.carregarSeguro();
    },
    watch: {
        // Observa mudanças no parâmetro 'id' da rota (se o usuário navegar entre seguros)
        '$route.params.id': 'carregarSeguro', // Agora observa a mudança do parâmetro da rota
    },
    methods: {
        carregarSeguro() {
            // Pega o ID (slug) da URL diretamente do parâmetro da rota
            const seguroSlug = this.$route.params.id; // Pega o 'id' da URL
            // Encontra o seguro correspondente ao slug nos dados
            this.seguro = segurosData.find((s) => s.slug === seguroSlug); // Usa o 'seguroSlug' encontrado

            // Opcional: Atualizar o título da página
            if (this.seguro && typeof document !== 'undefined') {
                document.title = `${this.seguro.nome} - Way Seguros`;
            } else if (typeof document !== 'undefined') {
                document.title = 'Seguro Não Encontrado - Way Seguros';
            }
        },
    },
};
</script>

<style scoped>
/* Sombras - Mantidas como convenção, ajuste se já tiver globalmente */
:root {
    --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
    --shadow-md: 0 4px 20px rgba(0, 0, 0, 0.12);
    --shadow-lg: 0 8px 30px rgba(0, 0, 0, 0.18);
}

.seguro-detalhe-page {
    padding: 140px 0;
    background: var(--color-background-light);
    min-height: 100vh;
    color: var(--color-primary-black);
}

.container {
    max-width: 1000px;
    margin: 0 auto;
    padding: 0 20px;
}

.seguro-content {
    background: var(--color-white);
    border-radius: 20px;
    box-shadow: var(--shadow-lg);
    padding: 50px;
    /* Padding maior */
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    border: 1px solid var(--color-border-light);
}

.seguro-header {
    margin-top: 20px;
    margin-bottom: 40px;
    position: relative;
    /* Para o link de voltar */
}

/* ADICIONAR: */
.seguro-detail-image {
    width: 110%;
    height: 300px;
    overflow: hidden;
    border-radius: 12px;
    margin: 0 0 30px -20px
}

.seguro-detail-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;
}

.seguro-content h1 {
    font-size: 3.2rem;
    /* Título maior */
    font-weight: 700;
    color: var(--color-dark-gray);
    /* Cinza muito escuro para títulos */
    margin-bottom: 20px;
    line-height: 1.2;
}

.seguro-description-hero {
    font-size: 1.4rem;
    color: var(--color-text-body);
    /* Cinza escuro para corpo do texto */
    max-width: 700px;
    margin: 0 auto 30px;
    /* Adicionado margem inferior */
    line-height: 1.6;
}

.back-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    margin-top: 20px;
    color: var(--color-accent-blue);
    /* Azul profissional para link */
    text-decoration: none;
    font-weight: 500;
    font-size: 1.1rem;
    transition: color 0.3s ease, transform 0.3s ease;
}

.back-link:hover {
    color: var(--color-accent-blue-dark);
    /* Azul mais escuro no hover */
    transform: translateX(-5px);
}

.back-link svg {
    width: 20px;
    height: 20px;
    flex-shrink: 0;
}

.seguro-details {
    margin-top: 60px;
    /* Margem maior */
    text-align: left;
    width: 100%;
    padding-top: 50px;
    /* Padding maior */
    border-top: 1px solid var(--color-border-light);
}

.seguro-details h2 {
    font-size: 2.5rem;
    /* Título maior */
    font-weight: 700;
    color: var(--color-dark-gray);
    /* Cinza muito escuro */
    margin-bottom: 35px;
    /* Margem maior */
    text-align: center;
}

.full-description {
    font-size: 1.15rem;
    /* Fonte um pouco maior */
    line-height: 1.8;
    color: var(--color-text-body);
    /* Cinza escuro para corpo do texto */
    margin-bottom: 50px;
    /* Margem maior */
    white-space: pre-wrap;
    /* Preserva quebras de linha e espaços no texto */
    text-align: justify;
    /* Texto justificado para melhor leitura */
}

.features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    /* Ajustado para melhor fluxo */
    gap: 25px;
    margin-top: 30px;
}

.feature-item-detail {
    display: flex;
    align-items: center;
    gap: 15px;
    background: var(--color-background-light);
    /* Fundo cinza muito claro */
    padding: 20px;
    border-radius: 12px;
    /* Borda mais suave */
    font-size: 1.1rem;
    font-weight: 600;
    color: var(--color-text-body);
    /* Cinza escuro para texto */
    transition: transform 0.2s ease, box-shadow 0.2s ease, background 0.2s ease;
    box-shadow: var(--shadow-sm);
    border: 1px solid var(--color-border-light);
}

.feature-item-detail:hover {
    transform: translateY(-5px);
    box-shadow: var(--shadow-md);
    background: var(--color-text-secondary);
    /* Cinza médio (prateado) no hover */
    color: var(--color-primary-black);
    /* Texto preto no hover */
}

.feature-item-detail:hover svg {
    color: var(--color-primary-black);
    /* Ícone preto no hover */
}

.feature-item-detail svg {
    color: var(--color-accent-blue);
    /* Ícone com azul profissional */
    flex-shrink: 0;
    transition: color 0.2s ease;
}

.cta-section-detail {
    margin-top: 80px;
    /* Margem maior */
    padding: 50px;
    /* Padding maior */
    background: linear-gradient(135deg, var(--color-primary-black) 0%, var(--color-dark-gray) 100%);
    border-radius: 20px;
    text-align: center;
    color: var(--color-white);
    box-shadow: var(--shadow-lg);
    position: relative;
    overflow: hidden;
}

.cta-section-detail::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"><g fill="none" fill-rule="evenodd"><g fill="%23FFFFFF" fill-opacity="0.05"><circle cx="30" cy="30" r="1"/></g></g></svg>');
    opacity: 0.1;
    pointer-events: none;
    z-index: 0;
}

.cta-section-detail h2 {
    color: var(--color-white);
    font-size: 2.8rem;
    margin-bottom: 25px;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
    position: relative;
    z-index: 1;
}

.cta-section-detail p {
    font-size: 1.3rem;
    color: var(--color-text-secondary);
    /* Cinza médio para textos secundários */
    margin-bottom: 40px;
    position: relative;
    z-index: 1;
}

.not-found {
    text-align: center;
    padding: 80px 20px;
    background: var(--color-white);
    border-radius: 20px;
    box-shadow: var(--shadow-md);
    color: var(--color-primary-black);
}

.not-found h1 {
    font-size: 2.5rem;
    color: var(--color-accent-blue);
    /* Usando azul profissional para destaque */
    margin-bottom: 20px;
}

.not-found p {
    font-size: 1.2rem;
    color: var(--color-text-body);
    /* Cinza escuro para corpo do texto */
    margin-bottom: 30px;
}

.btn {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    padding: 16px 32px;
    border-radius: 8px;
    text-decoration: none;
    font-weight: 600;
    transition: all 0.3s ease;
    font-size: 1.1rem;
    letter-spacing: 0.8px;
}

.btn-primary {
    background: var(--color-accent-blue);
    color: var(--color-white);
    box-shadow: var(--shadow-md);
}

.btn-primary:hover {
    background: var(--color-accent-blue-dark);
    transform: translateY(-3px);
    box-shadow: var(--shadow-lg);
}


/* Responsividade */
@media (max-width: 1024px) {
    .seguro-content {
        padding: 40px;
    }
}

@media (max-width: 768px) {
    .seguro-content {
        padding: 30px;
        border-radius: 15px;
    }

    .seguro-icon-lg {
        width: 90px;
        height: 90px;
        margin-bottom: 25px;
    }

    .seguro-icon-lg svg {
        width: 48px;
        height: 48px;
    }

    .seguro-content h1 {
        font-size: 2.5rem;
    }

    .seguro-description-hero {
        font-size: 1.2rem;
        margin-bottom: 20px;
    }

    .seguro-details h2 {
        font-size: 2rem;
        margin-bottom: 30px;
    }

    .full-description {
        font-size: 1.05rem;
        margin-bottom: 40px;
    }

    .features-grid {
        grid-template-columns: 1fr;
        gap: 20px;
    }

    .feature-item-detail {
        padding: 18px;
    }

    .cta-section-detail {
        padding: 40px;
        border-radius: 15px;
    }

    .cta-section-detail h2 {
        font-size: 2.2rem;
        margin-bottom: 20px;
    }

    .cta-section-detail p {
        font-size: 1.1rem;
    }

    .btn {
        padding: 14px 28px;
        font-size: 1rem;
    }
}

@media (max-width: 480px) {
    .seguro-content {
        padding: 20px;
    }

    .seguro-icon-lg {
        width: 80px;
        height: 80px;
        margin-bottom: 20px;
    }

    .seguro-icon-lg svg {
        width: 40px;
        height: 40px;
    }

    .seguro-content h1 {
        font-size: 2rem;
    }

    .seguro-description-hero {
        font-size: 1.1rem;
    }

    .back-link {
        font-size: 1rem;
    }

    .seguro-details h2 {
        font-size: 1.8rem;
    }

    .full-description {
        font-size: 1rem;
    }

    .cta-section-detail h2 {
        font-size: 1.8rem;
    }

    .cta-section-detail p {
        font-size: 1rem;
    }
}
</style>