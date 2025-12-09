<template>
    <div class="todos-seguros-page">
        <!-- Hero Section -->
        <section class="hero-section">
            <div class="container">
                <div class="hero-content">
                    <h1>Nossos produtos</h1>
                    <p>Descubra nossa linha completa com mais de 15 tipos de seguros para proteger você, sua família e
                        seu patrimônio</p>
                </div>
            </div>
        </section>

        <!-- Grid de Seguros -->
        <section class="seguros-grid-section">
            <div class="container">
                <div class="seguros-grid">
                    <div v-for="seguro in seguros" :key="seguro.id" class="seguro-card"
                        @click="navegarPara(seguro.slug)">
                        <div class="card-header">
                            <!-- AQUI ESTÁ A MUDANÇA: Substituímos o div.seguro-icon por div.card-image -->
                            <div class="card-image">
                                <img :src="`/public/images/${seguro.slug}.png`" :alt="`Imagem ${seguro.nome}`" />
                            </div>
                            <!-- REMOVIDO: <span class="categoria-badge" :class="seguro.categoria">{{ seguro.categoriaLabel }}</span> -->
                        </div>

                        <div class="card-content">
                            <h3>{{ seguro.nome }}</h3>
                            <p>{{ seguro.descricao }}</p>

                            <div class="features">
                                <div v-for="feature in seguro.features.slice(0, 3)" :key="feature" class="feature-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                        <path
                                            d="M9 12L11 14L15 10M21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12Z"
                                            stroke="currentColor" stroke-width="2" stroke-linecap="round"
                                            stroke-linejoin="round" />
                                    </svg>
                                    <span>{{ feature }}</span>
                                </div>
                            </div>
                        </div>

                        <div class="card-footer">
                            <button class="btn-saiba-mais">
                                Saiba Mais
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" stroke-width="2"
                                        stroke-linecap="round" stroke-linejoin="round" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="cta-section">
            <div class="container">
                <div class="cta-content">
                    <h2>Não encontrou o que procura?</h2>
                    <p>Entre em contato conosco e nossos especialistas te ajudarão a encontrar a proteção ideal</p>
                    <router-link to="/contato" class="btn btn-primary btn-lg">
                        Falar com Especialista
                    </router-link>
                </div>
            </div>
        </section>
    </div>
</template>

<script>
// Seu script permanece o mesmo
import segurosData from '../data/segurosData'; // Importa os dados centralizados

export default {
    name: 'TodosSeguros',
    data() {
        return {
            seguros: segurosData
        }
    },
    methods: {
        navegarPara(slug) {
            this.$router.push({ name: 'SeguroDetalhe', params: { id: slug } });
        }
    },
    mounted() {
        console.log('Página TodosSeguros carregada!');
    }
}
</script>
<style scoped>
/* Sombras - Mantidas como convenção, ajuste se já tiver globalmente */
:root {
    --shadow-sm: 0 1px 3px rgba(0, 0, 0, 0.08);
    --shadow-md: 0 4px 20px rgba(0, 0, 0, 0.12);
    --shadow-lg: 0 8px 30px rgba(0, 0, 0, 0.18);
}

.todos-seguros-page {
    min-height: 100vh;
    background-color: var(--color-background-light);
    /* Fundo geral da página */
}

/* Hero Section */
.hero-section {
    padding: 140px 0 60px;
    color: var(--color-white);
    text-align: center;
    position: relative;
    overflow: hidden;
}

.hero-section::before {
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

.hero-content {
    position: relative;
    /* Para ficar acima do ::before */
    z-index: 1;
    max-width: 800px;
    margin: 0 auto;
}

.hero-content h1 {
    color: var(--color-dark-gray);
    font-size: 3.5rem;
    /* Aumentado para mais impacto */
    font-weight: 700;
    margin-bottom: 25px;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.hero-content p {
    font-size: 1.4rem;
    /* Aumentado */
    color: var(--color-text-body);
    /* Agora usando --color-text-secondary para "prateado" */
    line-height: 1.6;
}

/* Seguros Grid */

.seguros-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
    /* Ajustado para melhor fluxo */
    gap: 30px;
    /* Faz cada célula do grid ter a mesma altura para alinhar botões/títulos */
    grid-auto-rows: 1fr;
}

.seguro-card {
    background: var(--color-white);
    border-radius: 16px;
    overflow: hidden;
    box-shadow: var(--shadow-md);
    /* Sombra mais visível */
    transition: all 0.3s ease;
    cursor: pointer;
    border: 1px solid var(--color-border-light);
    /* Borda sutil */
    display: flex;
    flex-direction: column;
    justify-content: space-between;
}

.seguro-card:hover {
    transform: translateY(-10px);
    /* Mais destaque no hover */
    box-shadow: var(--shadow-lg);
    /* Sombra maior no hover */
}

.card-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
}

.card-image {
    width: 100%;
    height: 200px;
    /* Altura fixa para a área da imagem */
    overflow: hidden;
    /* Garante que a imagem não saia da borda */
    border-radius: 16px 16px 0 0;
    /* Arredonda apenas os cantos superiores */
    position: relative;
    /* Para possíveis efeitos de hover ou overlays */
}

.card-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    /* Faz a imagem cobrir a área sem distorcer, cortando se necessário */
    transition: transform 0.3s ease;
    /* Transição suave para o efeito de zoom */
}

.seguro-card:hover .card-image img {
    transform: scale(1.05);
    /* Leve zoom na imagem ao passar o mouse sobre o card */
}

/* Ajustes no .seguro-card para acomodar a imagem no topo */
.seguro-card {
    background: var(--color-white);
    border-radius: 16px;
    /* Mantém a borda arredondada */
    overflow: hidden;
    /* Importante para a imagem arredondada */
    box-shadow: var(--shadow-md);
    transition: all 0.3s ease;
    cursor: pointer;
    border: 1px solid var(--color-border-light);
    display: flex;
    flex-direction: column;
    /* Para a imagem ficar acima do conteúdo */
    justify-content: space-between;
}

/* .seguro-icon {
    width: 65px; */
/* Tamanho do ícone um pouco maior */
/* height: 65px;
    border-radius: 15px; */
/* Borda mais quadrada */
/* display: flex; */
/* align-items: center;
    justify-content: center; */
/* color: var(--color-white); */
/* Cor do ícone */
/* box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15); */
/* Sombra no ícone */
/* flex-shrink: 0; */
/* Para evitar que encolha */
/* } */

/* .seguro-icon svg {
    width: 36px;
    height: 36px;
} */

/* REMOVIDO: .categoria-badge CSS */
/* .categoria-badge { ... } */

/* REMOVIDO: Cores das categorias CSS */
/* .categoria-badge.pessoais { ... } */
/* .categoria-badge.empresariais { ... } */
/* .categoria-badge.especiais { ... } */

.card-content {
    padding: 20px 30px;
    /* Torna o conteúdo do card um flex container em coluna para controlar espaçamento
       e permitir que o footer fique alinhado ao final quando o card ocupar toda a altura */
    display: flex;
    flex-direction: column;
    gap: 12px;
    flex: 1 1 auto;
}

.card-content h3 {
    font-size: 1.5rem;
    /* Um pouco maior */
    font-weight: 700;
    color: var(--color-dark-gray);
    /* Cinza muito escuro para títulos */
    margin-bottom: 12px;
}

.card-content p {
    color: var(--color-text-body);
    /* Cinza escuro para o corpo do texto */
    line-height: 1.6;
    margin-bottom: 20px;
    font-size: 0.95rem;
}

.features {
    display: flex;
    flex-direction: column;
    gap: 8px;
    /* Empurra as features para baixo quando houver espaço extra, mantendo títulos/descrições alinhados */
    margin-top: auto;
}

.feature-item {
    display: flex;
    align-items: center;
    gap: 10px;
    /* Espaço maior */
    font-size: 0.9rem;
    color: var(--color-text-body);
    /* Cinza escuro para contraste */
}

.feature-item svg {
    color: var(--color-accent-blue);
    /* Azul profissional nos ícones */
    flex-shrink: 0;
}

.card-footer {
    padding: 0 30px 30px;
}

.btn-saiba-mais {
    width: 100%;
    padding: 14px 20px;
    /* Padding maior */
    background: var(--color-primary-black);
    /* Botão preto principal */
    color: var(--color-white);
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    /* Espaço maior para o ícone */
    letter-spacing: 0.8px;
    font-size: 1.05rem;
}

.btn-saiba-mais:hover {
    background: var(--color-dark-gray);
    /* Cinza muito escuro no hover */
    transform: translateY(-2px);
    box-shadow: var(--shadow-sm);
}

.btn-saiba-mais svg {
    transition: transform 0.3s ease;
}

.btn-saiba-mais:hover svg {
    transform: translateX(4px);
}

/* CTA Section */
.cta-section {
    padding: 80px 0;
    margin-bottom: -80px;
    margin-top: 80px;
    background: linear-gradient(135deg, var(--color-primary-black) 0%, var(--color-dark-gray) 50%);
    color: var(--color-white);
    text-align: center;
    position: relative;
    overflow: hidden;
}

.cta-section::before {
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

.cta-content {
    position: relative;
    /* Para ficar acima do ::before */
    z-index: 1;
    max-width: 700px;
    margin: 0 auto;
}

.cta-content h2 {
    color: var(--color-text-secondary);
    font-size: 2.8rem;
    /* Aumentado */
    font-weight: 700;
    margin-bottom: 25px;
    text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
}

.cta-content p {
    font-size: 1.3rem;
    color: var(--color-text-secondary);
    /* Cinza médio para textos secundários */
    margin-bottom: 40px;
    line-height: 1.6;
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
    /* Botão principal com azul profissional */
    color: var(--color-white);
    box-shadow: var(--shadow-md);
}

.btn-primary:hover {
    background: var(--color-accent-blue-dark);
    /* Azul mais escuro no hover */
    transform: translateY(-3px);
    box-shadow: var(--shadow-lg);
}

/* Responsividade */
@media (max-width: 1024px) {
    .seguros-grid {
        grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    }
}

@media (max-width: 768px) {
    .hero-content h1 {
        font-size: 2.5rem;
    }

    .hero-content p {
        font-size: 1.2rem;
    }

    /* REMOVIDO: .filters { ... } */
    /* REMOVIDO: .filter-btn { ... } */

    .seguros-grid {
        grid-template-columns: 1fr;
        /* Coluna única em telas pequenas */
        gap: 25px;
    }

    .seguro-card {
        padding-bottom: 25px;
    }

    .card-header {
        padding: 25px 25px 0;
    }

    .card-content {
        padding: 20px 25px;
    }

    .card-footer {
        padding: 0 25px 25px;
    }

    .seguro-icon {
        width: 60px;
        height: 60px;
    }

    .seguro-icon svg {
        width: 32px;
        height: 32px;
    }

    .cta-content h2 {
        font-size: 2.2rem;
    }

    .cta-content p {
        font-size: 1.1rem;
    }
}

@media (max-width: 480px) {
    .hero-content h1 {
        font-size: 2rem;
    }

    .hero-content p {
        font-size: 1rem;
    }

    /* REMOVIDO: .filter-btn { ... } */
    .cta-content h2 {
        font-size: 1.8rem;
    }

    .cta-content p {
        font-size: 1rem;
    }

    .btn {
        padding: 14px 28px;
        font-size: 1rem;
    }
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}
</style>