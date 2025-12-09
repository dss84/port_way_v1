<!-- src/components/Footer.vue -->
<template>
    <footer class="footer">
        <div class="container">
            <!-- Seção Principal do Footer -->
            <div class="footer-content">
                <!-- Coluna 1: Logo e Descrição -->
                <div class="footer-column">
                    <div class="footer-logo">
                        <img src="/images/logo.png" alt="1Way Seguros">
                    </div>
                    <p class="footer-description">
                        Sua segurança é nossa prioridade. Oferecemos as melhores soluções em seguros
                        com atendimento personalizado e cobertura completa para você e sua família.
                    </p>
                    <div class="social-links">
                        <a href="https://facebook.com/1wayseguros" aria-label="Facebook"><i
                                class="fab fa-facebook-f"></i></a>
                        <a href="https://instagram.com/1wayseguros" aria-label="Instagram"><i
                                class="fab fa-instagram"></i></a>
                        <a href="https://linkedin.com/company/1wayseguros" aria-label="LinkedIn"><i
                                class="fab fa-linkedin-in"></i></a>
                        <a href="https://wa.me/554831120992?text=Ol%C3%A1%2C%20estou%20no%20site%20da%201Way%20Seguros%20e%20gostaria%20de%20saber%20mais%20sobre%3A%20"
                            aria-label="WhatsApp"><i class="fab fa-whatsapp"></i></a>
                    </div>
                </div>

                <!-- Coluna 2: Links Rápidos -->
                <div class="footer-column">
                    <h4>Links Rápidos</h4>
                    <ul class="footer-links">
                        <li><router-link to="/">Início</router-link></li>
                        <li><router-link to="/todos-seguros">Seguros</router-link></li>
                        <!-- <li><a href="#parceiros">Parceiros</a></li> -->
                        <li><a href="#sobre">Sobre Nós</a></li>
                        <li><a href="#contato">Contato</a></li>
                    </ul>
                </div>

                <!-- Coluna 3: Seguros
                <div class="footer-column">
                    <h4>Nossos Seguros</h4>
                    <ul class="footer-links">
                        <li><a href="#">Seguro Auto</a></li>
                        <li><a href="#">Seguro Residencial</a></li>
                        <li><a href="#">Seguro Vida</a></li>
                        <li><a href="#">Seguro Empresarial</a></li>
                        <li><a href="#">Seguro Viagem</a></li>
                    </ul>
                </div> -->

                <!-- Coluna 4: Contato -->
                <div class="footer-column">
                    <h4>Contato</h4>
                    <div class="contact-info">
                        <div class="contact-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>Rua Fúlvio Aducci, 627 - sala 405<br>Estreito, Florianópolis - SC</span>
                        </div>
                        <div class="contact-item">
                            <i class="fas fa-phone"></i>
                            <a href="tel:04831120992">(48) 3112-0992</a>
                        </div>
                        <div class="contact-item">
                            <i class="fas fa-envelope"></i>
                            <a href="mailto:online@1wayseguros.com.br">online@1wayseguros.com.br</a>
                        </div>
                        <div class="info-item">
                            <span>CNPJ: 39.674.592/0001-62</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Linha Divisória -->
            <div class="footer-divider"></div>

            <!-- Seção de Copyright -->
            <div class="footer-bottom">
                <div class="copyright">
                    <p>&copy; 2025 1Way Corretora de Seguros Ltda - Todos os direitos reservados.</p>
                </div>
                <div class="footer-bottom-links">
                    <router-link to="/politica-privacidade">Política de Privacidade</router-link>
                </div>
            </div>
        </div>
    </footer>
</template>

<script>
export default {
    name: 'Footer'
}
</script>

<style scoped>
.footer {
    background: linear-gradient(135deg, var(--color-primary-black) 0%, #1a1a1a 100%);
    color: var(--color-white);
    padding: 60px 0 20px;
    margin-top: 80px;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

.footer-content {
    display: grid;
    grid-template-columns: 2fr 1.5fr 1.5fr;
    gap: 40px;
    margin-bottom: 40px;
}

.footer-column h4 {
    color: var(--color-white);
    font-size: 1.2rem;
    font-weight: 600;
    margin-bottom: 20px;
    position: relative;
}

.footer-column h4::after {
    content: '';
    position: absolute;
    bottom: -8px;
    left: 0;
    width: 30px;
    height: 2px;
    background: var(--color-light-gray);
}

/* Logo e Descrição */
.footer-logo {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
}

.footer-logo img {
    height: 40px;
}

.footer-logo h3 {
    color: var(--color-white);
    font-size: 1.5rem;
    font-weight: 700;
    margin: 0;
}

.footer-description {
    color: var(--color-light-gray);
    line-height: 1.6;
    margin-bottom: 25px;
    font-size: 0.95rem;
}

/* Redes Sociais */
.social-links {
    display: flex;
    gap: 15px;
}

.social-links a {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 50%;
    color: var(--color-white);
    text-decoration: none;
    transition: all 0.3s ease;
    backdrop-filter: blur(10px);
}

.social-links a:hover {
    background: var(--color-light-gray);
    color: var(--color-text);
    transform: translateY(-2px);
}

/* Links do Footer */
.footer-links {
    list-style: none;
    padding: 0;
    margin: 0;
}

.footer-links li {
    margin-bottom: 12px;
}

.footer-links a {
    color: var(--color-light-gray);
    text-decoration: none;
    transition: color 0.3s ease;
    font-size: 0.95rem;
}

.footer-links a:hover {
    color: var(--color-white);
}

/* Informações de Contato */
.contact-info {
    display: flex;
    flex-direction: column;
    gap: 15px;
}

.contact-item {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    color: var(--color-light-gray);
    font-size: 0.95rem;
}

.contact-item i {
    color: var(--color-light-gray);
    width: 16px;
    margin-top: 2px;
    flex-shrink: 0;
}

/* Linha Divisória */
.footer-divider {
    height: 1px;
    background: rgba(255, 255, 255, 0.1);
    margin: 40px 0 30px;
}

/* Parte Inferior do Footer */
.footer-bottom {
    display: flex;
    justify-content: space-between;
    align-items: center;
    flex-wrap: wrap;
    gap: 20px;
}

.copyright p {
    color: var(--color-light-gray);
    margin: 0;
    font-size: 0.9rem;
}

.footer-bottom-links {
    display: flex;
    gap: 25px;
}

.footer-bottom-links a {
    color: var(--color-light-gray);
    text-decoration: none;
    font-size: 0.9rem;
    transition: color 0.3s ease;
}

.footer-bottom-links a:hover {
    color: var(--color-white);
}

/* Responsividade */
@media (max-width: 1024px) {
    .footer-content {
        grid-template-columns: 1fr 1fr;
        gap: 30px;
    }
}

@media (max-width: 768px) {
    .footer {
        padding: 40px 0 20px;
        margin-top: 60px;
    }

    .footer-content {
        grid-template-columns: 1fr;
        gap: 30px;
    }

    .footer-bottom {
        flex-direction: column;
        text-align: center;
        gap: 15px;
    }

    .footer-bottom-links {
        justify-content: center;
    }
}

@media (max-width: 480px) {
    .container {
        padding: 0 15px;
    }

    .footer-logo {
        justify-content: center;
        text-align: center;
    }

    .footer-description {
        text-align: center;
    }

    .social-links {
        justify-content: center;
    }

    .footer-bottom-links {
        flex-direction: column;
        gap: 10px;
    }
}
</style>