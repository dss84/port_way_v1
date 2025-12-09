<!-- src/components/Portfolio.vue -->
<template>
    <section id="portfolio" class="portfolio-section" aria-labelledby="portfolioMainHeading">
        <div class="container">
            <!-- Header da Seção -->
            <header class="section-header">
                <h2 id="portfolioMainHeading" class="section-title text-center">Nossos Clientes e Parceiros</h2>
                <p class="section-subtitle text-center">
                    Confiança e segurança construídas em parceria com as <strong>melhores seguradoras</strong> do mercado e a satisfação de nossos
                    clientes.
                </p>
            </header>

            <!-- Grid de Parceiros/Clientes -->
            <div class="portfolio-grid" role="list" aria-label="Lista de seguradoras parceiras e clientes da 1Way Seguros">
                <!-- Exemplo de Card de Parceiro/Marca -->
                <article class="portfolio-item" role="listitem" aria-labelledby="portoSeguroTitle">
                    <div class="item-content">
                        <img 
                            src="/images/partner-porto.png" 
                            alt="Logotipo da Porto Seguro" 
                            class="partner-logo" 
                            width="80" 
                            height="80" 
                            loading="lazy"
                        />
                        <h3 id="portoSeguroTitle">Porto Seguro</h3>
                        <p>
                            Líder no setor, a Porto Seguro oferece soluções completas e inovadoras em seguros, 
                            garantindo a proteção de milhões de brasileiros.
                        </p>
                    </div>
                </article>

                <article class="portfolio-item" role="listitem" aria-labelledby="bradescoSegurosTitle">
                    <div class="item-content">
                        <img 
                            src="/images/partner-bradesco.png" 
                            alt="Logotipo da Bradesco Seguros" 
                            class="partner-logo" 
                            width="80" 
                            height="80" 
                            loading="lazy"
                        />
                        <h3 id="bradescoSegurosTitle">Bradesco Seguros</h3>
                        <p>
                            Referência em seguros no Brasil, a Bradesco Seguros se destaca pela excelência e 
                            solidez em diversas modalidades de proteção.
                        </p>
                    </div>
                </article>

                <article class="portfolio-item" role="listitem" aria-labelledby="azulSegurosTitle">
                    <div class="item-content">
                        <img 
                            src="/images/partner-azul.png" 
                            alt="Logotipo da Azul Seguros" 
                            class="partner-logo" 
                            width="80" 
                            height="80" 
                            loading="lazy"
                        />
                        <h3 id="azulSegurosTitle">Azul Seguros</h3>
                        <p>
                            Com foco na agilidade e no atendimento digital, a Azul Seguros é uma parceira moderna 
                            e eficiente, ideal para quem busca praticidade.
                        </p>
                    </div>
                </article>

                <article class="portfolio-item" role="listitem" aria-labelledby="sulamAmericaTitle">
                    <div class="item-content">
                        <img 
                            src="/images/partner-sulam.png" 
                            alt="Logotipo da SulAmérica Seguros" 
                            class="partner-logo" 
                            width="80" 
                            height="80" 
                            loading="lazy"
                        />
                        <h3 id="sulamAmericaTitle">SulAmérica</h3>
                        <p>
                            Com mais de 120 anos de história, a SulAmérica é sinônimo de tradição e inovação em 
                            planos de saúde, odontológicos e diversos seguros.
                        </p>
                    </div>
                </article>

                <!-- Adicione mais itens conforme necessário -->
            </div>

            <div class="call-to-action text-center">
                <p>Junte-se aos milhares de clientes satisfeitos da 1Way Seguros e encontre a proteção ideal!</p>
                <router-link 
                    to="/contato" 
                    class="btn btn-primary btn-lg"
                    aria-label="Solicitar Cotação de Seguro Personalizada"
                >
                    Solicitar Cotação Personalizada
                </router-link>
            </div>
        </div>
    </section>
</template>

<script setup>
// Nenhuma alteração no script
</script>

<style scoped>
/* Mantém todo o CSS existente - sem alterações no CSS, apenas observações */
.portfolio-section {
    padding: 80px 0;
    background-color: #f8f9fa;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

/* Modificado para header */
.section-header { 
    text-align: center;
    margin-bottom: 3rem; /* Equivalente ao margin-bottom do .section-subtitle */
}

.section-title {
    font-size: 2.5rem;
    font-weight: 700;
    color: #2c3e50;
    margin-bottom: 1rem;
    text-align: center;
}

.section-subtitle {
    font-size: 1.2rem;
    color: #6c757d;
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.6;
}

.portfolio-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 2rem;
    margin-bottom: 3rem;
}

.portfolio-item {
    background: white;
    border-radius: 10px;
    padding: 2rem;
    text-align: center;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
    border: 1px solid #e9ecef;
}

.portfolio-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

.item-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    height: 100%;
}

.partner-logo {
    width: 80px; /* Definido no HTML, mas mantido aqui para consistência */
    height: 80px; /* Definido no HTML, mas mantido aqui para consistência */
    object-fit: contain;
    margin-bottom: 1.5rem;
}

.portfolio-item h3 {
    font-size: 1.5rem;
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 1rem;
}

.portfolio-item p {
    color: #6c757d;
    line-height: 1.6;
    margin-bottom: 1.5rem;
    flex-grow: 1;
}

/* A seção CTA abaixo não é utilizada no template fornecido, mas mantida caso haja reuso */
.cta-section {
    text-align: center;
    padding: 3rem 2rem;
    background: white;
    border-radius: 10px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
    border: 1px solid #e9ecef;
}

.cta-section h3 {
    font-size: 1.8rem;
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 1rem;
}

.cta-section p {
    color: #6c757d;
    margin-bottom: 2rem;
    font-size: 1.1rem;
}

.cta-button {
    background: linear-gradient(135deg, #007bff 0%, #0056b3 100%);
    color: white;
    padding: 12px 30px;
    border: none;
    border-radius: 25px;
    font-size: 1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    text-decoration: none;
    display: inline-block;
}

.cta-button:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(25, 28, 31, 0.3);
    color: white;
    text-decoration: none;
}

.call-to-action {
    text-align: center;
}

/* Responsividade */
@media (max-width: 768px) {
    .portfolio-section {
        padding: 60px 0;
    }
    
    .section-title {
        font-size: 2rem;
    }
    
    .section-subtitle {
        font-size: 1.1rem;
        margin-bottom: 2rem;
    }
    
    .portfolio-grid {
        gap: 1.5rem;
        margin-bottom: 2rem;
    }
    
    .portfolio-item {
        padding: 1.5rem;
    }
    
    .cta-section {
        padding: 2rem 1.5rem;
    }
    
    .cta-button {
        padding: 12px 25px;
        font-size: 1rem;
    }
}

@media (max-width: 480px) {
    .portfolio-grid {
        grid-template-columns: 1fr;
    }

    .portfolio-item {
        max-width: 350px;
        margin: 0 auto;
    }
}
</style>