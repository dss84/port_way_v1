<template>
    <div class="services-page">
        <!-- Hero Section -->
        <section class="hero-section">
            <div class="container">
                <div class="hero-content fade-in">
                    <h1>Nossos Serviços</h1>
                    <p class="hero-subtitle">
                        Soluções completas em seguros para proteger o que mais importa para você
                    </p>
                </div>
            </div>
        </section>

        <!-- Services Grid -->
        <section class="services-grid-section">
            <div class="container">
                <div class="services-grid">
                    <div v-for="(service, index) in services" :key="index" class="service-card stagger-animation"
                        :style="{ animationDelay: `${index * 0.1}s` }">
                        <div class="service-icon">
                            <i :class="service.icon"></i>
                        </div>
                        <h3>{{ service.title }}</h3>
                        <p>{{ service.description }}</p>
                        <ul class="service-features">
                            <li v-for="feature in service.features" :key="feature">
                                <i class="fas fa-check"></i>
                                {{ feature }}
                            </li>
                        </ul>
                        <button class="btn-primary">Solicitar Cotação</button>
                    </div>
                </div>
            </div>
        </section>

        <!-- Process Section -->
        <section class="process-section">
            <div class="container">
                <h2 class="section-title fade-in">Como Funciona</h2>
                <div class="process-timeline">
                    <div v-for="(step, index) in processSteps" :key="index" class="process-step slide-in-left"
                        :style="{ animationDelay: `${index * 0.2}s` }">
                        <div class="step-number">{{ index + 1 }}</div>
                        <div class="step-content">
                            <h3>{{ step.title }}</h3>
                            <p>{{ step.description }}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- CTA Section -->
        <section class="cta-section">
            <div class="container">
                <div class="cta-content fade-in">
                    <h2>Pronto para se Proteger?</h2>
                    <p>Entre em contato conosco e descubra a solução ideal para suas necessidades</p>
                    <router-link to="/contato" class="btn-primary">Fale Conosco</router-link>
                </div>
            </div>
        </section>
    </div>
</template>

<script>
export default {
    name: 'Services',
    data() {
        return {
            services: [
                {
                    icon: 'fas fa-car',
                    title: 'Seguro Auto',
                    description: 'Proteção completa para seu veículo com as melhores seguradoras do mercado.',
                    features: [
                        'Cobertura contra roubo e furto',
                        'Assistência 24h',
                        'Carro reserva',
                        'Proteção contra terceiros'
                    ]
                },
                {
                    icon: 'fas fa-home',
                    title: 'Seguro Residencial',
                    description: 'Segurança total para sua casa e família com coberturas abrangentes.',
                    features: [
                        'Proteção contra incêndio',
                        'Cobertura de conteúdo',
                        'Responsabilidade civil',
                        'Assistência domiciliar'
                    ]
                },
                {
                    icon: 'fas fa-heartbeat',
                    title: 'Seguro Vida',
                    description: 'Tranquilidade para você e sua família em todos os momentos.',
                    features: [
                        'Cobertura por morte',
                        'Invalidez permanente',
                        'Doenças graves',
                        'Assistência funeral'
                    ]
                },
                {
                    icon: 'fas fa-building',
                    title: 'Seguro Empresarial',
                    description: 'Soluções corporativas para proteger seu negócio e colaboradores.',
                    features: [
                        'Responsabilidade civil',
                        'Equipamentos',
                        'Lucros cessantes',
                        'Cyber segurança'
                    ]
                },
                {
                    icon: 'fas fa-plane',
                    title: 'Seguro Viagem',
                    description: 'Viaje com segurança e tranquilidade para qualquer destino.',
                    features: [
                        'Cobertura médica',
                        'Bagagem extraviada',
                        'Cancelamento de viagem',
                        'Cobertura mundial'
                    ]
                },
                {
                    icon: 'fas fa-shield-alt',
                    title: 'Seguro Garantia',
                    description: 'Proteção para contratos e operações comerciais complexas.',
                    features: [
                        'Licitações públicas',
                        'Contratos de obra',
                        'Fornecimento',
                        'Judicial'
                    ]
                }
            ],
            processSteps: [
                {
                    title: 'Análise de Necessidades',
                    description: 'Avaliamos seu perfil e identificamos as melhores opções de cobertura para suas necessidades específicas.'
                },
                {
                    title: 'Cotação Personalizada',
                    description: 'Elaboramos propostas detalhadas com as principais seguradoras do mercado para você comparar.'
                },
                {
                    title: 'Contratação Simplificada',
                    description: 'Cuidamos de toda a documentação e processo de contratação de forma rápida e segura.'
                },
                {
                    title: 'Acompanhamento Contínuo',
                    description: 'Oferecemos suporte completo durante toda a vigência da apólice, incluindo sinistros e renovações.'
                }
            ]
        }
    },
    mounted() {
        this.initAnimations();
    },
    methods: {
        initAnimations() {
            const observerOptions = {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate');
                    }
                });
            }, observerOptions);

            // Observe all animation elements
            document.querySelectorAll('.fade-in, .slide-in-left, .stagger-animation').forEach(el => {
                observer.observe(el);
            });
        }
    }
}
</script>

<style scoped>
.services-page {
    min-height: 100vh;
}

.hero-section {
    background: linear-gradient(135deg, var(--color-black) 0%, var(--color-primary) 100%);
    color: white;
    padding: 8rem 0 4rem;
    text-align: center;
}

.hero-content h1 {
    font-size: 3.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
    background: linear-gradient(45deg, white, var(--color-silver));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
}

.hero-subtitle {
    font-size: 1.25rem;
    opacity: 0.9;
    max-width: 600px;
    margin: 0 auto;
}

.services-grid-section {
    padding: 5rem 0;
    background: var(--color-white);
}

.services-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
    gap: 2rem;
    margin-top: 3rem;
}

.service-card {
    background: white;
    padding: 2.5rem;
    border-radius: 12px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    text-align: center;
    transition: all 0.3s ease;
    border: 1px solid var(--color-light-gray);
    opacity: 0;
    transform: translateY(30px);
}

.service-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
}

.service-card.animate {
    opacity: 1;
    transform: translateY(0);
}

.service-icon {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, var(--color-primary), var(--color-black));
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin: 0 auto 1.5rem;
    font-size: 2rem;
    color: white;
}

.service-card h3 {
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 1rem;
    color: var(--color-black);
}

.service-card p {
    color: var(--color-gray);
    margin-bottom: 1.5rem;
    line-height: 1.6;
}

.service-features {
    list-style: none;
    padding: 0;
    margin: 1.5rem 0;
    text-align: left;
}

.service-features li {
    display: flex;
    align-items: center;
    margin-bottom: 0.5rem;
    color: var(--color-gray);
}

.service-features i {
    color: var(--color-primary);
    margin-right: 0.5rem;
    font-size: 0.875rem;
}

.process-section {
    padding: 5rem 0;
    background: var(--color-light-gray);
}

.section-title {
    text-align: center;
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 3rem;
    color: var(--color-black);
}

.process-timeline {
    max-width: 800px;
    margin: 0 auto;
}

.process-step {
    display: flex;
    align-items: flex-start;
    margin-bottom: 3rem;
    opacity: 0;
    transform: translateX(-50px);
    transition: all 0.6s ease;
}

.process-step.animate {
    opacity: 1;
    transform: translateX(0);
}

.step-number {
    width: 60px;
    height: 60px;
    background: linear-gradient(135deg, var(--color-primary), var(--color-black));
    color: white;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.5rem;
    font-weight: 700;
    margin-right: 2rem;
    flex-shrink: 0;
}

.step-content h3 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: var(--color-black);
}

.step-content p {
    color: var(--color-gray);
    line-height: 1.6;
}

.cta-section {
    background: var(--color-black);
    color: white;
    padding: 4rem 0;
    text-align: center;
}

.cta-content h2 {
    font-size: 2.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
}

.cta-content p {
    font-size: 1.125rem;
    opacity: 0.9;
    margin-bottom: 2rem;
}

/* Animations */
.fade-in {
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.6s ease;
}

.fade-in.animate {
    opacity: 1;
    transform: translateY(0);
}

.slide-in-left {
    opacity: 0;
    transform: translateX(-50px);
    transition: all 0.6s ease;
}

.slide-in-left.animate {
    opacity: 1;
    transform: translateX(0);
}

.stagger-animation {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
}

.stagger-animation.animate {
    opacity: 1;
    transform: translateY(0);
}

@media (max-width: 768px) {
    .hero-content h1 {
        font-size: 2.5rem;
    }

    .services-grid {
        grid-template-columns: 1fr;
    }

    .process-step {
        flex-direction: column;
        text-align: center;
    }

    .step-number {
        margin: 0 auto 1rem;
    }
}
</style>