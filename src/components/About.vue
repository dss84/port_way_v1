<!-- src/components/About.vue -->
<template>
    <section id="about" class="about-section" itemscope itemtype="https://schema.org/Organization">
        <div class="container">
            <div class="about-content">
                <!-- Lado Esquerdo: Texto -->
                <div class="about-text">
                    <h2 class="section-title">QUEM SOMOS</h2>
                    <div itemprop="description">
                        <p class="description">
                            Na <span>1Way Seguros</span>, sua tranquilidade e segurança são nossa prioridade. Com mais
                            de uma década
                            de experiência,
                            construímos uma reputação sólida, oferecendo soluções personalizadas que fazem a diferença
                            na vida de cada cliente.
                        </p>

                        <p class="description"><em>Não somos apenas vendedores de apólices</em>, somos consultores
                            especializados. Analisamos seu
                            perfil, necessidades e orçamento para encontrar a proteção ideal.
                            Com uma equipe experiente e as melhores seguradoras do país, garantimos a melhor cobertura
                            pelo melhor preço.
                        </p>

                        <p class="description">Escolha a 1Way Seguros e tenha um parceiro comprometido com seu
                            bem-estar. Junte-se a
                            milhares de clientes satisfeitos e descubra
                            a eficiência de uma proteção feita para você.
                        </p>
                        <p class="description">1Way Seguros: Sua vida, nossa prioridade.</p>
                    </div>
                </div>

                <!-- Lado Direito: Imagem + Estatísticas -->
                <div class="about-visual">
                    <!-- Imagem -->
                    <div class="about-image">
                        <img src="/images/imageway.webp" alt="Equipe da 1Way Seguros" class="image-placeholder" />
                    </div>

                    <!-- Estatísticas -->
                    <div class="statistics" role="region" aria-label="Estatísticas da Way Seguros">
                        <div class="stat-item" itemprop="aggregateRating" itemscope
                            itemtype="https://schema.org/AggregateRating">
                            <div class="stat-number" itemprop="ratingValue">+5k</div>
                            <div class="stat-label">Clientes Protegidos</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number">+1000</div>
                            <div class="stat-label">Avaliações 5★ Google</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number">24/7</div>
                            <div class="stat-label">Suporte Disponível</div>
                        </div>
                        <div class="stat-item">
                            <div class="stat-number">30+</div>
                            <div class="stat-label">Seguradoras Parceiras</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
@font-face {
    font-family: 'MinhaFontExclusiva';
    src: url('@/assets/fonts/HelveticaNowDisplay-Black.woff2') format('woff2'),
        url('@/assets/fonts/HelveticaNowDisplay-Black.woff') format('woff');
}

.about-section {
    padding: 80px 0;
    background: #ffffff;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

.about-content {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 60px;
    align-items: start;
}

/* Lado Esquerdo - Texto */
.about-text {
    display: flex;
    flex-direction: column;
    justify-content: center;
    height: 100%;
}

.section-title {
    font-family: 'MinhaFontExclusiva', sans-serif;
    font-size: 2.5rem;
    font-weight: normal;
    color: #000000;
    margin-bottom: 24px;
    line-height: 1.2;
}

.description {
    font-size: 1.1rem;
    color: #333333;
    line-height: 1.7;
    margin-bottom: 20px;
}

.description:last-child {
    margin-bottom: 0;
}

/* Lado Direito - Visual */
.about-visual {
    display: flex;
    flex-direction: column;
    height: 100%;
}

.about-image {
    flex: 1;
    margin-bottom: 30px;
}

.image-placeholder {
    width: 100%;
    height: 280px;
    object-fit: cover;
    object-position: center 20%;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border: 2px solid #c0c0c0;
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
}

.placeholder-icon {
    width: 100%;
    height: 100%;
    opacity: 0.8;
}

/* Estatísticas */
.statistics {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    padding: 24px;
    background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
    border: 1px solid #e0e0e0;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.05);
}

.stat-item {
    text-align: center;
    padding: 16px 8px;
}

.stat-number {
    font-size: 2.2rem;
    font-weight: 800;
    color: #000000;
    margin-bottom: 8px;
    background: linear-gradient(135deg, #000000 0%, #404040 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.stat-label {
    font-size: 0.9rem;
    color: #666666;
    font-weight: 500;
    line-height: 1.3;
}

/* Responsividade */
@media (max-width: 968px) {
    .about-content {
        grid-template-columns: 1fr;
        gap: 40px;
    }

    .section-title {
        font-size: 2.2rem;
        text-align: center;
    }

    .about-text {
        text-align: center;
    }

    .image-placeholder {
        height: 240px;
    }
}

@media (max-width: 768px) {
    .about-section {
        padding: 60px 0;
    }

    .statistics {
        grid-template-columns: 1fr;
        gap: 16px;
        padding: 20px;
    }

    .stat-number {
        font-size: 1.8rem;
    }

    .section-title {
        font-size: 1.9rem;
    }

    .description {
        font-size: 1rem;
    }
}

@media (max-width: 480px) {
    .container {
        padding: 0 16px;
    }

    .about-content {
        gap: 30px;
    }

    .statistics {
        padding: 16px;
    }

    .stat-item {
        padding: 12px 4px;
    }
}
</style>