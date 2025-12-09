<template>
  <div class="about-page">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container">
        <div class="hero-content fade-in">
          <h1>Sobre a Premium Way</h1>
          <p class="hero-subtitle">
            Mais de 15 anos protegendo o que mais importa para você
          </p>
        </div>
      </div>
    </section>

    <!-- Company Story -->
    <section class="story-section">
      <div class="container">
        <div class="row">
          <div class="col-md-6 slide-in-left">
            <h2>Nossa História</h2>
            <p>
              Fundada em 2008, a Premium Way nasceu com o propósito de revolucionar 
              o mercado de seguros no Brasil. Começamos como uma pequena corretora 
              familiar e hoje somos referência nacional em soluções de proteção.
            </p>
            <p>
              Nossa jornada é marcada pela inovação constante, atendimento humanizado 
              e compromisso inabalável com a satisfação dos nossos clientes.
            </p>
          </div>
          <div class="col-md-6 slide-in-right">
            <div class="image-placeholder">
              <span>Imagem da Empresa</span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Values Section -->
    <section class="values-section">
      <div class="container">
        <h2 class="section-title fade-in">Nossos Valores</h2>
        <div class="values-grid">
          <div class="value-card" v-for="(value, index) in values" :key="index" 
               :style="{ animationDelay: `${index * 0.2}s` }">
            <div class="value-icon">{{ value.icon }}</div>
            <h3>{{ value.title }}</h3>
            <p>{{ value.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Team Section -->
    <section class="team-section">
      <div class="container">
        <h2 class="section-title fade-in">Nossa Equipe</h2>
        <div class="team-grid">
          <div class="team-member" v-for="(member, index) in team" :key="index"
               :style="{ animationDelay: `${index * 0.15}s` }">
            <div class="member-photo">
              <span>{{ member.initials }}</span>
            </div>
            <h3>{{ member.name }}</h3>
            <p class="member-role">{{ member.role }}</p>
            <p class="member-description">{{ member.description }}</p>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  name: 'About',
  data() {
    return {
      values: [
        {
          icon: '🎯',
          title: 'Excelência',
          description: 'Buscamos a perfeição em cada atendimento e solução oferecida.'
        },
        {
          icon: '🤝',
          title: 'Confiança',
          description: 'Construímos relacionamentos duradouros baseados na transparência.'
        },
        {
          icon: '⚡',
          title: 'Agilidade',
          description: 'Respostas rápidas e eficientes para suas necessidades.'
        },
        {
          icon: '🛡️',
          title: 'Proteção',
          description: 'Sua segurança e tranquilidade são nossa prioridade máxima.'
        }
      ],
      team: [
        {
          name: 'Carlos Silva',
          role: 'CEO & Fundador',
          initials: 'CS',
          description: 'Especialista em seguros com mais de 20 anos de experiência no mercado.'
        },
        {
          name: 'Ana Santos',
          role: 'Diretora Comercial',
          initials: 'AS',
          description: 'Responsável pela expansão nacional e parcerias estratégicas.'
        },
        {
          name: 'Roberto Lima',
          role: 'Diretor Técnico',
          initials: 'RL',
          description: 'Especialista em análise de riscos e produtos de seguros complexos.'
        },
        {
          name: 'Marina Costa',
          role: 'Gerente de Atendimento',
          initials: 'MC',
          description: 'Coordena nossa equipe de atendimento e garante a excelência no serviço.'
        }
      ]
    }
  },
  mounted() {
    this.observeElements();
  },
  methods: {
    observeElements() {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate');
          }
        });
      }, { threshold: 0.1 });

      document.querySelectorAll('.fade-in, .slide-in-left, .slide-in-right, .value-card, .team-member').forEach(el => {
        observer.observe(el);
      });
    }
  }
}
</script>

<style scoped>
.about-page {
  padding-top: 80px;
}

.hero-section {
  background: linear-gradient(135deg, var(--color-dark) 0%, var(--color-primary) 100%);
  color: white;
  padding: 100px 0;
  text-align: center;
}

.hero-content h1 {
  font-size: 3.5rem;
  margin-bottom: 1rem;
  font-weight: 300;
}

.hero-subtitle {
  font-size: 1.3rem;
  opacity: 0.9;
  max-width: 600px;
  margin: 0 auto;
}

.story-section {
  padding: 100px 0;
}

.story-section h2 {
  font-size: 2.5rem;
  margin-bottom: 2rem;
  color: var(--color-dark);
}

.story-section p {
  font-size: 1.1rem;
  line-height: 1.8;
  margin-bottom: 1.5rem;
  color: var(--color-text);
}

.image-placeholder {
  background: var(--color-light);
  height: 300px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 8px;
  color: var(--color-text);
  font-size: 1.1rem;
}

.values-section {
  background: var(--color-light);
  padding: 100px 0;
}

.values-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.value-card {
  background: white;
  padding: 2rem;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 4px 20px rgba(0,0,0,0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  opacity: 0;
  transform: translateY(30px);
  animation: slideUp 0.6s ease forwards;
}

.value-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 30px rgba(0,0,0,0.15);
}

.value-icon {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.value-card h3 {
  font-size: 1.3rem;
  margin-bottom: 1rem;
  color: var(--color-dark);
}

.team-section {
  padding: 100px 0;
}

.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 3rem;
}

.team-member {
  text-align: center;
  opacity: 0;
  transform: translateY(30px);
  animation: slideUp 0.6s ease forwards;
}

.member-photo {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: var(--color-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 2rem;
  font-weight: bold;
  margin: 0 auto 1.5rem;
  transition: transform 0.3s ease;
}

.team-member:hover .member-photo {
  transform: scale(1.05);
}

.team-member h3 {
  font-size: 1.3rem;
  margin-bottom: 0.5rem;
  color: var(--color-dark);
}

.member-role {
  color: var(--color-primary);
  font-weight: 600;
  margin-bottom: 1rem;
}

.member-description {
  color: var(--color-text);
  line-height: 1.6;
}

/* Animations */
@keyframes slideUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  opacity: 0;
  transform: translateY(20px);
  transition: all 0.6s ease;
}

.slide-in-left {
  opacity: 0;
  transform: translateX(-50px);
  transition: all 0.6s ease;
}

.slide-in-right {
  opacity: 0;
  transform: translateX(50px);
  transition: all 0.6s ease;
}

.fade-in.animate,
.slide-in-left.animate,
.slide-in-right.animate {
  opacity: 1;
  transform: translate(0);
}

@media (max-width: 768px) {
  .hero-content h1 {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.1rem;
  }
  
  .story-section h2 {
    font-size: 2rem;
  }
}
</style>