<!-- src/components/Services.vue -->
<template>
    <section id="servicos" class="services-section" aria-labelledby="servicesMainHeading">
        <div class="container">
            <!-- Header da Seção -->
            <header class="services-header">
                <h2 id="servicesMainHeading" class="services-title">Nossos Produtos</h2>
                <p class="services-subtitle">
                    Sua proteção sob medida para o que realmente importa. Descubra as melhores coberturas para você e
                    sua família e receba uma consultoria personalizada sem custo para contratar seu seguro, sem
                    complicação.
                </p>
            </header>

            <!-- Grid de Seguros -->
            <div class="services-grid" role="list" aria-label="Lista de tipos de seguros oferecidos">
                <!-- Seguro Auto -->
                <article class="service-card" role="listitem" @click="navigateToSeguroDetail('auto')">
                    <div class="card-image">
                        <img src="/images/auto.png" alt="Imagem Seguro Auto" />
                    </div>
                    <div class="card-content">
                        <h3 class="service-title">Seguro Automóvel</h3>
                        <p class="service-description">
                            Proteção completa e assistência 24h em todo o Brasil. Converse com nossos especialistas e
                            encontre a melhor opção para seu carro
                        </p>
                    </div>
                </article>

                <!-- Seguro Residencial -->
                <article class="service-card" role="listitem" @click="navigateToSeguroDetail('residencial')">
                    <div class="card-image">
                        <img src="/images/residencial.png" alt="Imagem Seguro Residencial" />
                    </div>
                    <h3 class="service-title">Seguro Residencial</h3>
                    <p class="service-description">
                        Seu lar protegido, sua mente tranquila. Fale com nossos especialistas e garanta a segurança do
                        seu patrimônio
                    </p>
                </article>

                <!-- Seguro Vida -->
                <article class="service-card" role="listitem" @click="navigateToSeguroDetail('vida')">
                    <div class="card-image">
                        <img src="/images/vida.png" alt="Imagem Seguro Vida" />
                    </div>
                    <h3 class="service-title">Seguro de Vida</h3>
                    <p class="service-description">
                        Cobertura para morte, invalidez, assistência funeral e mais.
                        Saiba sobre o uso em vida e garanta o futuro da sua família com a consultoria da
                        1Way
                    </p>
                </article>

                <!-- Seguro Empresarial -->
                <article class="service-card" role="listitem" @click="navigateToSeguroDetail('empresarial')">
                    <div class="card-image">
                        <img src="/images/empresarial.png" alt="Imagem Seguro Empresarial" />
                    </div>
                    <h3 class="service-title">Seguro Empresarial</h3>
                    <p class="service-description">
                        Garanta a continuidade da sua empresa. Proteção patrimonial, responsabilidade civil e outros
                        riscos. Fale com a 1Way e ache sua solução ideal
                    </p>
                </article>

                <!-- Plano de Saúde -->
                <article class="service-card" role="listitem" @click="navigateToSeguroDetail('saude')">
                    <div class="card-image">
                        <img src="/images/saude.png" alt="Imagem Plano de Saúde" />
                    </div>
                    <h3 class="service-title">Planos de Saúde</h3>
                    <p class="service-description">
                        Invista na sua saúde: consultas, exames, internações e rede credenciada de excelência. A 1Way te
                        ajuda a achar o plano perfeito para sua qualidade de vida
                    </p>
                </article>

                <!-- Consórcio -->
                <article class="service-card" role="listitem" @click="navigateToSeguroDetail('consorcio')">
                    <div class="card-image">
                        <img src="/images/consorcio.png" alt="Imagem Consórcio" />
                    </div>
                    <h3 class="service-title">Consórcio</h3>
                    <p class="service-description">
                        Conquiste seus objetivos de forma inteligente, sem juros e liberdade para escolher o melhor
                        momento.
                    </p>
                </article>
            </div>

            <!-- CTA para Ver Todos os Seguros -->
            <div class="services-cta">
                <router-link to="/todos-seguros" class="btn-todos-seguros"
                    aria-label="Ver lista completa de todos os tipos de seguros oferecidos pela 1Way Seguros">
                    Ver Todos os Produtos
                </router-link>
            </div>
        </div>
    </section>
</template>

<script setup>
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import segurosData from '../data/segurosData'; // Importa os dados centralizados

const router = useRouter();

// Define os slugs dos seguros que você quer exibir nesta seção
const featuredSeguroSlugs = [
    'auto',
    'residencial',
    'vida',
    'empresarial',
    'saude', // Este slug corresponde a "Planos de Saúde"
    'consorcio' // O novo slug para Consórcio
];

// Filtra os seguros do segurosData para exibir apenas os em destaque
const featuredSeguros = computed(() => {
    return featuredSeguroSlugs.map(slug =>
        segurosData.find(seguro => seguro.slug === slug)
    ).filter(Boolean); // O .filter(Boolean) remove quaisquer seguros que não forem encontrados
});

// Método para navegar para a página de detalhes do seguro
const navigateToSeguroDetail = (slug) => {
    router.push({ name: 'SeguroDetalhe', params: { id: slug } });
};
</script>

<style scoped>
@font-face {
    font-family: 'MinhaFontExclusiva';
    src: url('@/assets/fonts/HelveticaNowDisplay-Black.woff2') format('woff2'),
        url('@/assets/fonts/HelveticaNowDisplay-Black.woff') format('woff');
}

/* Mantém todo o CSS existente - sem alterações */

#servicos {
    scroll-margin-top: 60px;
    /* Ajuste conforme sua necessidade */
}

.services-section {
    padding: 80px 0;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

.services-header {
    text-align: center;
    margin-bottom: 60px;
}

.services-title {
    font-family: 'MinhaFontExclusiva', sans-serif;
    font-size: 2.5rem;
    font-weight: normal;
    color: #2c3e50;
    margin-bottom: 20px;
    position: relative;
}

.services-title::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: linear-gradient(90deg, #969899, #000000);
    border-radius: 2px;
}

.services-subtitle {
    font-size: 1.2rem;
    color: #6c757d;
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.6;
}

.services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 30px;
    margin-bottom: 60px;
}

.service-card {
    background: white;
    border-radius: 15px;
    text-align: center;
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.08);
    transition: all 0.3s ease;
    /* Transição suave para todas as propriedades */
    border: 1px solid #e9ecef;
    cursor: pointer;
    /* ESSENCIAL: Mostra que é clicável com a "mãozinha" */
    position: relative;
    /* Pode ser útil para efeitos futuros */
    overflow: hidden;
    /* Garante que elementos filhos não transbordem durante transições */
}

.service-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.15);
    transition: all 0.3s ease;
    border-color: #007bff;
}

.card-image {
    width: 100%;
    height: 200px;
    /* ajuste a altura conforme necessário */
    overflow: hidden;
    border-radius: 15px 15px 0 0;
    margin-bottom: 20px;
    position: relative;
}

.card-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
}

.service-icon {
    width: 80px;
    height: 80px;
    margin: 0 auto 25px;
    background: linear-gradient(135deg, #4f5052, #1b1c1d);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    transition: all 0.3s ease;
}

.service-card:hover .service-icon {
    transform: scale(1.1);
    background: linear-gradient(135deg, #0056b3, #004085);
}

.service-icon svg {
    width: 40px;
    height: 40px;
}

.service-title {
    font-size: 1.4rem;
    font-weight: lighter;
    color: #2c3e50;
    margin-bottom: 15px;
}

.service-description {
    color: #6c757d;
    line-height: 1.6;
    font-size: 1rem;
    padding: 0px 30px 30px 30px;
}

.services-cta {
    text-align: center;
}

.btn-todos-seguros {
    display: inline-block;
    background-color: #007bff;
    background-image: linear-gradient(135deg, #007bff, #0056b3);
    background-blend-mode: overlay;
    color: white;
    padding: 18px 35px;
    text-decoration: none;
    border-radius: 50px;
    font-weight: 600;
    font-size: 1.1rem;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 123, 255, 0.3);
}

.btn-todos-seguros:hover {
    background-color: #0056b3;
    background-image: linear-gradient(135deg, #0056b3, #004085);
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(0, 123, 255, 0.4);
}

/* Responsividade */
@media (max-width: 768px) {
    .services-section {
        padding: 60px 0;
    }

    .services-title {
        font-size: 2rem;
    }

    .services-subtitle {
        font-size: 1.1rem;
    }

    .services-grid {
        grid-template-columns: 1fr;
        gap: 25px;
        margin-bottom: 50px;
    }

    .service-card {
        padding: 30px 20px;
    }

    .btn-todos-seguros {
        padding: 16px 28px;
        font-size: 1rem;
    }
}

@media (max-width: 480px) {
    .services-title {
        font-size: 1.8rem;
    }

    .services-subtitle {
        font-size: 1rem;
    }

    .service-card {
        padding: 25px 15px;
    }

    .service-icon {
        width: 60px;
        height: 60px;
        margin-bottom: 20px;
    }

    .service-icon svg {
        width: 36px;
        height: 36px;
    }
}
</style>