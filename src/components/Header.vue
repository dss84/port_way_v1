<!-- src/components/Header.vue -->
<template>
    <header :class="['header', { 'scrolled': scrolled }]">
        <div class="container">
            <!-- Logo agora é um router-link para a Home -->
            <router-link to="/" class="logo" @click="closeMobileMenu">
                <img src="/images/logo.png" alt="Way Seguros Logo" />
            </router-link>

            <nav :class="{ 'open': isMobileMenuOpen }">
                <ul>
                    <li>
                        <router-link to="/" @click="closeMobileMenu"
                            :class="{ 'active': $route.path === '/' && !$route.hash }">Início</router-link>
                    </li>
                    <li>
                        <router-link to="/todos-seguros" @click="closeMobileMenu"
                            :class="{ 'active': $route.path === '/todos-seguros' || $route.path.startsWith('/seguros/') }">Seguros</router-link>
                    </li>
                    <!-- <li> -->
                    <!-- MUDANÇA: usar @click para navegar para home + seção -->
                    <!-- <a href="#portfolio" @click="navigateToSection('portfolio', $event)">Parceiros</a> -->
                    <!-- </li> -->
                    <li>
                        <!-- MUDANÇA: usar @click para navegar para home + seção -->
                        <a href="#about" @click="navigateToSection('about', $event)">Sobre Nós</a>
                    </li>
                    <li>
                        <router-link to="/contato" @click="closeMobileMenu">Contato</router-link>
                    </li>
                    <li>
                        <router-link to="/trabalhe-conosco" @click="closeMobileMenu">Trabalhe Conosco</router-link>
                    </li>
                </ul>
            </nav>
            <button class="menu-toggle" @click="toggleMobileMenu">
                <i class="fas fa-bars" v-if="!isMobileMenuOpen"></i>
                <i class="fas fa-times" v-else></i>
            </button>
        </div>
    </header>
</template>

<script setup>
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue';
import { useRoute, useRouter } from 'vue-router'; // Adicionar useRouter

const scrolled = ref(false);
const isMobileMenuOpen = ref(false);
const route = useRoute();
const router = useRouter(); // Adicionar router
const updateHeaderState = () => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
        return;
    }

    const heroSection = document.querySelector('.hero-section');

    if (!heroSection) {
        scrolled.value = true;
        return;
    }

    const headerElement = document.querySelector('.header');
    const heroBottom = heroSection.getBoundingClientRect().bottom;
    const threshold = (headerElement ? headerElement.offsetHeight : 0) + 20;

    scrolled.value = heroBottom <= threshold;
};

const handleScroll = () => {
    updateHeaderState();
};

const toggleMobileMenu = () => {
    isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

const closeMobileMenu = () => {
    isMobileMenuOpen.value = false;
};

// NOVA FUNÇÃO: navegar para home + seção específica
const navigateToSection = (section, event) => {
    if (event) event.preventDefault();
    closeMobileMenu();

    if (route.path === '/') {
        const element = document.getElementById(section);
        const header = document.querySelector('.header');
        const headerHeight = header ? header.offsetHeight : 0;

        if (element) {
            const elementTop = element.getBoundingClientRect().top + window.pageYOffset;
            window.scrollTo({
                top: elementTop - headerHeight - 10,
                behavior: 'smooth'
            });
        }
    } else {
        router.push(`/#${section}`);
    }
};

onMounted(() => {
    window.addEventListener('scroll', handleScroll, { passive: true });
    updateHeaderState();
});

onUnmounted(() => {
    window.removeEventListener('scroll', handleScroll);
});

watch(
    () => route.fullPath,
    () => {
        nextTick(() => {
            updateHeaderState();
        });
    }
);
</script>

<style scoped>
.header {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    background: rgba(0, 0, 0, 0.25);
    /* Fundo translúcido enquanto o hero está visível */
    backdrop-filter: blur(10px);
    z-index: 1000;
    transition: all 0.3s ease;
    border-bottom: 1px solid var(--color-dark-gray);
    /* Borda inferior sutil */
}

.header.scrolled {
    background: rgba(0, 0, 0, 0.85);
    /* Fundo mais escuro (aprox. 80% de opacidade) ao sair do hero */
    box-shadow: 0 2px 20px rgba(0, 0, 0, 0.3);
    /* Sombra mais visível no preto */
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    height: 80px;
}

.logo {
    display: flex;
    align-items: center;
    gap: 15px;
    text-decoration: none;
    /* Remover sublinhado do router-link */
}

.logo img {
    height: 50px;
    width: auto;
}

/* Removido o h1 do logo, já que a imagem é o logo principal.
   Se tiver texto de logo, adicione de volta dentro do router-link. */
/* .logo h1 {
    font-size: 1.8rem;
    font-weight: 700;
    color: var(--color-white);
} */

nav ul {
    display: flex;
    list-style: none;
    gap: 30px;
    margin: 0;
    padding: 0;
}

nav a {
    text-decoration: none;
    color: var(--color-white);
    /* Links do menu em branco */
    font-weight: 500;
    font-size: 1rem;
    transition: all 0.3s ease;
    position: relative;
    padding: 5px 0;
}

nav a:hover,
nav a.active {
    /* Agora o .active também tem o mesmo estilo do hover */
    color: var(--color-text-secondary);
    /* Links do menu em hover/ativo com azul de acento */
}

nav a::after {
    content: '';
    position: absolute;
    bottom: 0;
    left: 0;
    width: 0;
    height: 2px;
    background: var(--color-text-secondary);
    /* Sublinhado em azul de acento */
    transition: width 0.3s ease;
}

nav a:hover::after,
nav a.active::after {
    /* Agora o .active também tem o sublinhado */
    width: 100%;
}

.menu-toggle {
    display: none;
    background: none;
    border: none;
    font-size: 1.5rem;
    color: var(--color-white);
    /* Ícone do menu em branco */
    cursor: pointer;
    transition: color 0.3s ease;
}

.menu-toggle:hover {
    color: var(--color-accent-blue);
    /* Ícone do menu em hover com azul de acento */
}

/* Mobile Styles */
@media (max-width: 768px) {
    .menu-toggle {
        display: block;
    }

    nav {
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        background: var(--color-primary-black);
        /* Fundo do menu mobile preto */
        backdrop-filter: blur(10px);
        border-top: 1px solid var(--color-dark-gray);
        /* Borda superior sutil */
        transform: translateY(-100%);
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
    }

    nav.open {
        transform: translateY(0);
        opacity: 1;
        visibility: visible;
    }

    nav ul {
        flex-direction: column;
        gap: 0;
        padding: 20px;
    }

    nav li {
        border-bottom: 1px solid var(--color-dark-gray);
        /* Bordas entre itens do menu mobile */
    }

    nav li:last-child {
        border-bottom: none;
    }

    nav a {
        display: block;
        padding: 15px 0;
        font-size: 1.1rem;
    }

    .logo img {
        height: 40px;
    }
}

@media (max-width: 480px) {
    .container {
        padding: 0 15px;
        height: 70px;
    }

    .logo img {
        height: 35px;
    }
}
</style>
