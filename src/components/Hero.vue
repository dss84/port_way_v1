<!-- src/components/Hero.vue -->
<template>
    <section class="hero-section" role="banner" aria-labelledby="heroMainHeading">
        <div class="hero-content container">
            <h1 id="heroMainHeading" class="hero-title">
                Tranquilidade Garantida<br>Proteja Sua Vida, Família e Negócio com a <strong><span
                        class="highlight">1Way
                        Seguros</span></strong>
            </h1>
            <p class="hero-subtitle">
                Coberturas completas e descomplicadas, desenhadas para o seu perfil. Tenha a segurança que você precisa,
                com a agilidade e o suporte humanizado que só a 1Way oferece.
            </p>
            <div class="hero-buttons">
                <!-- <router-link to="/contato" class="btn btn-primary btn-hero"
                    aria-label="Solicitar cotação de seguro agora" title="Solicitar Cotação de Seguro">
                    Solicitar Cotação
                </router-link> -->
                <a href="#contact" class="btn btn-primary btn-hero" aria-label="Solicitar cotação de seguro"
                    title="Solicitar Cotação">
                    Solicitar Cotação
                </a>
                <a href="#servicos" class="btn btn-secondary btn-hero" aria-label="Conheça nossos serviços de seguro"
                    title="Nossos Serviços">
                    Nossos Serviços
                </a>
            </div>
        </div>
        <div class="hero-background"></div>
    </section>
</template>

<script setup>
// Não há lógica complexa aqui, apenas um componente estático.
</script>

<style scoped>
@font-face {
    font-family: 'MinhaFontExclusiva';
    src: url('@/assets/fonts/HelveticaNowDisplay-Black.woff2') format('woff2'),
        url('@/assets/fonts/HelveticaNowDisplay-Black.woff') format('woff');
}

/* COMENTÁRIOS E CORREÇÕES NA SEÇÃO STYLE */
.hero-section {
    position: relative;
    width: 100%;
    min-height: 100vh;
    /* Ocupa a altura total da viewport - Bom para o "above the fold" */
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    color: var(--color-white);
    /* Garante que o texto principal seja branco */
    text-align: center;
    padding-top: 80px;
    /* Espaço para o header fixo */
}

.hero-background {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    /* 
     * CORREÇÃO IMPORTANTE PARA O CAMINHO DA IMAGEM:
     * Se a imagem "about-image.jpg" estiver na pasta public/images, 
     * o caminho correto em CSS será '/images/about-image.jpg'
     * O prefixo '/way-seguros/public/' não é necessário em um build de produção.
     */
    background: linear-gradient(180deg, var(--color-primary-black) 0%, var(--color-dark-gray) 50%), url('/images/ponte_luz.jpg');
    background-size: cover;
    background-position: center;
    background-repeat: no-repeat;
    /* blend-mode para misturar a imagem com o degradê. experimente 'multiply', 'overlay', 'soft-light' */
    background-blend-mode: multiply;
    opacity: 0.9;
    /* Opacidade do degradê/imagem combinada */
    z-index: -1;
}

.hero-content {
    position: relative;
    z-index: 1;
    max-width: 900px;
    animation: fadeInFromBottom 1s ease-out forwards;
}

.hero-title {
    font-family: 'MinhaFontExclusiva', sans-serif;
    font-size: 3.8em;
    font-weight: 700;
    margin-bottom: 20px;
    line-height: 1.1;
    letter-spacing: -1px;
    color: var(--color-text-secondary);
    /* Título em branco no fundo escuro */
}

.highlight {
    color: var(--color-white);
    /* Destaque em azul de acento para o nome da empresa */
}

.hero-subtitle {
    font-size: 1.5em;
    margin-bottom: 40px;
    line-height: 1.6;
    max-width: 700px;
    margin-left: auto;
    margin-right: auto;
    font-weight: 300;
    opacity: 0.9;
    color: rgba(255, 255, 255, 0.9);
    /* Subtítulo em branco mais suave */
}

.hero-buttons {
    display: flex;
    gap: 20px;
    justify-content: center;
    margin-top: 30px;
}

.btn-hero {
    padding: 18px 35px;
    font-size: 1.1em;
    border-radius: 8px;
    min-width: 200px;
    font-weight: 600;
    transition: all 0.3s ease;
}

.btn-primary {
    background-color: var(--color-accent-blue);
    color: var(--color-white);
    border: 2px solid var(--color-accent-blue);
}

.btn-primary:hover {
    background-color: var(--color-accent-blue-dark);
    border-color: var(--color-accent-blue-dark);
    transform: translateY(-3px);
    box-shadow: 0 8px 15px rgba(0, 86, 179, 0.3);
    /* Sombra ajustada para o azul */
}

.btn-secondary {
    background-color: transparent;
    color: var(--color-white);
    border: 2px solid var(--color-white);
}

.btn-secondary:hover {
    background-color: rgba(255, 255, 255, 0.1);
    transform: translateY(-3px);
    box-shadow: 0 8px 15px rgba(0, 0, 0, 0.2);
}

/* Animações */
@keyframes fadeInFromBottom {
    from {
        opacity: 0;
        transform: translateY(30px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

/* Responsividade */
@media (max-width: 992px) {
    .hero-title {
        font-size: 3em;
    }

    .hero-subtitle {
        font-size: 1.3em;
    }

    .hero-buttons {
        flex-direction: column;
        align-items: center;
    }

    .btn-hero {
        width: 80%;
        max-width: 300px;
    }
}

@media (max-width: 768px) {
    .hero-section {
        min-height: 80vh;
        padding-top: 60px;
    }

    .hero-title {
        font-size: 2.5em;
    }

    .hero-subtitle {
        font-size: 1.1em;
    }

    .hero-buttons {
        gap: 15px;
    }

    .btn-hero {
        padding: 15px 25px;
        font-size: 1em;
    }
}

@media (max-width: 480px) {
    .hero-section {
        min-height: 70vh;
        padding-top: 50px;
    }

    .hero-title {
        font-size: 2em;
        margin-bottom: 15px;
    }

    .hero-subtitle {
        font-size: 0.95em;
        margin-bottom: 30px;
    }

    .btn-hero {
        width: 100%;
        max-width: 250px;
    }

    .hero-content {
        padding: 0 20px;
    }
}
</style>