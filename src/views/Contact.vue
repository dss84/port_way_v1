<template>
    <div class="contact-page">
        <!-- Hero Section -->
        <section class="hero-section">
            <div class="container">
                <div class="hero-content fade-in">
                    <h1>Entre em Contato</h1>
                    <p class="hero-subtitle">
                        Estamos prontos para proteger o que mais importa para você
                    </p>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section class="contact-section">
            <div class="container">
                <div class="contact-grid">
                    <!-- Formulário -->
                    <div class="contact-form-container fade-in">
                        <h2>Fale conosco</h2>
                        <p>Preencha o formulário e tire suas dúvidas</p>

                        <!-- Mensagem de Sucesso -->
                        <div v-if="showSuccess" class="success-message">
                            <i class="fas fa-check-circle"></i>
                            <p>Mensagem enviada com sucesso! Entraremos em contato em breve.</p>
                        </div>

                        <!-- Mensagem de Erro -->
                        <div v-if="showError" class="error-message">
                            <i class="fas fa-exclamation-circle"></i>
                            <p>Erro ao enviar mensagem. Tente novamente ou entre em contato pelo WhatsApp.</p>
                        </div>

                        <form @submit.prevent="sendEmail" class="contact-form" ref="form">
                            <div class="form-group">
                                <label for="name">Nome Completo *</label>
                                <input type="text" id="name" name="from_name" v-model="form.name" required
                                    :disabled="isLoading">
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="email">E-mail *</label>
                                    <input type="email" id="email" name="from_email" v-model="form.email" required
                                        :disabled="isLoading">
                                </div>
                                <div class="form-group">
                                    <label for="phone">Telefone *</label>
                                    <input type="tel" id="phone" name="phone" v-model="form.phone" required
                                        :disabled="isLoading">
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="insurance">Tipo de Seguro *</label>
                                <select id="insurance" name="insurance_type" v-model="form.insurance" required
                                    :disabled="isLoading">
                                    <option value="">Selecione o tipo de seguro</option>
                                    <option value="Seguro Automóvel">Seguro Auto</option>
                                    <option value="Seguro Residencial">Seguro Residencial</option>
                                    <option value="Seguro de Vida">Seguro de Vida</option>
                                    <option value="Seguro Empresarial">Seguro Empresarial</option>
                                    <option value="Seguro Viagem">Seguro Viagem</option>
                                    <option value="outros">Outros</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label for="message">Mensagem</label>
                                <textarea id="message" name="message" v-model="form.message" rows="4"
                                    placeholder="Conte-nos mais sobre suas necessidades..."
                                    :disabled="isLoading"></textarea>
                            </div>

                            <!-- Campos ocultos para EmailJS -->
                            <input type="hidden" name="subject" value="Nova Solicitação de Cotação - 1Way Seguros">
                            <input type="hidden" name="sent_date" :value="new Date().toLocaleString('pt-BR')">

                            <button type="submit" class="submit-btn" :disabled="isLoading">
                                <span v-if="!isLoading">
                                    <i class="fas fa-paper-plane"></i>
                                    Enviar Solicitação
                                </span>
                                <span v-else>
                                    <i class="fas fa-spinner fa-spin"></i>
                                    Enviando...
                                </span>
                            </button>
                        </form>
                    </div>

                    <!-- Informações de Contato -->
                    <div class="contact-info fade-in">
                        <h2>Fale Conosco</h2>
                        <p>Entre em contato através dos nossos canais de atendimento</p>

                        <div class="contact-item">
                            <div class="contact-icon">
                                <i class="fas fa-phone"></i>
                            </div>
                            <div class="contact-details">
                                <h3>Telefone</h3>
                                <p>(48) 3112-0992</p>
                            </div>
                        </div>

                        <div class="contact-item">
                            <div class="contact-icon">
                                <i class="fas fa-envelope"></i>
                            </div>
                            <div class="contact-details">
                                <h3>E-mail</h3>
                                <p>atendimento@1wayseguros.com.br</p>
                            </div>
                        </div>

                        <div class="contact-item">
                            <div class="contact-icon">
                                <i class="fab fa-whatsapp"></i>
                            </div>
                            <div class="contact-details">
                                <h3>WhatsApp</h3>
                                <p>(48) 3112-0992</p>
                                <a href="https://wa.me/554831120992?text=Olá! Vim pelo site e gostaria de solicitar uma cotação de seguro."
                                    class="whatsapp-btn">
                                    <i class="fab fa-whatsapp"></i>
                                    Conversar no WhatsApp
                                </a>
                            </div>
                        </div>

                        <div class="contact-item">
                            <div class="contact-icon">
                                <i class="fas fa-map-marker-alt"></i>
                            </div>
                            <div class="contact-details">
                                <h3>Endereço</h3>
                                <p>Rua Fúlvio Aducci, 627 - sala 405<br>Estreito, Florianópolis SC<br>CEP: 88075-001</p>
                            </div>
                        </div>

                        <div class="contact-item">
                            <div class="contact-icon">
                                <i class="fas fa-clock"></i>
                            </div>
                            <div class="contact-details">
                                <h3>Horário de Atendimento</h3>
                                <p>Segunda a Sexta: 8h às 18h</p>
                            </div>
                        </div>

                        <!-- Redes Sociais -->
                        <div class="social-media">
                            <h3>Siga-nos nas Redes Sociais</h3>
                            <div class="social-icons">
                                <a href="https://facebook.com/1wayseguros" class="social-icon facebook">
                                    <i class="fab fa-facebook-f"></i>
                                </a>
                                <a href="https://instagram.com/1wayseguros" class=" social-icon instagram">
                                    <i class="fab fa-instagram"></i>
                                </a>
                                <a href="https://linkedin.com/company/1wayseguros" class="social-icon linkedin">
                                    <i class="fab fa-linkedin-in"></i>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
</template>

<script>
import emailjs from '@emailjs/browser'

const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID

export default {
    name: 'ContactPage',
    data() {
        return {
            form: {
                name: '',
                email: '',
                phone: '',
                insurance: '',
                message: ''
            },
            isLoading: false,
            showSuccess: false,
            showError: false
        }
    },
    mounted() {
        if (!EMAILJS_PUBLIC_KEY) {
            console.warn('[ContactPage] VITE_EMAILJS_PUBLIC_KEY não configurado. O formulário ficará inoperante.')
            return
        }

        emailjs.init(EMAILJS_PUBLIC_KEY)

        // Animações
        this.animateElements()
    },
    methods: {
        async sendEmail() {
            if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID) {
                console.error('[ContactPage] IDs do EmailJS ausentes. Configure VITE_EMAILJS_SERVICE_ID e VITE_EMAILJS_TEMPLATE_ID.')
                this.showError = true
                return
            }

            this.isLoading = true
            this.showSuccess = false
            this.showError = false

            try {
                const result = await emailjs.sendForm(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    this.$refs.form
                )

                console.log('Email enviado com sucesso:', result.text)
                this.showSuccess = true
                this.resetForm()

                // Esconder mensagem de sucesso após 5 segundos
                setTimeout(() => {
                    this.showSuccess = false
                }, 5000)

            } catch (error) {
                console.error('Erro ao enviar email:', error)
                this.showError = true

                // Esconder mensagem de erro após 5 segundos
                setTimeout(() => {
                    this.showError = false
                }, 5000)
            } finally {
                this.isLoading = false
            }
        },

        resetForm() {
            this.form = {
                name: '',
                email: '',
                phone: '',
                insurance: '',
                message: ''
            }
        },

        animateElements() {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate')
                    }
                })
            })

            document.querySelectorAll('.fade-in').forEach(el => {
                observer.observe(el)
            })
        }
    }
}
</script>

<style scoped>
/* Reset e Base */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

.contact-page {
    min-height: 100vh;
    background: #e2e8f0;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 2rem;
}

/* Hero Section */
.hero-section {
    background: #e2e8f0;
    color: white;
    padding: 8rem 0 4rem;
    text-align: center;
}

.hero-content h1 {
    font-size: 3.5rem;
    font-weight: 700;
    margin-bottom: 1rem;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
}

.hero-subtitle {
    font-size: 1.2rem;
    opacity: 0.9;
    max-width: 600px;
    margin: 0 auto;
}

/* Contact Section */
.contact-section {
    background: #e2e8f0;
    padding: 3rem 0;
    margin-top: -2rem;
    border-radius: 2rem 2rem 0 0;
    margin-bottom: -80px;
    padding-bottom: 80px;
}

.contact-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: start;
}

/* Formulário */
.contact-form-container {
    background: white;
    padding: 3rem;
    border-radius: 1rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
}

.contact-form-container h2 {
    color: #2d3748;
    font-size: 2rem;
    margin-bottom: 0.5rem;
}

.contact-form-container p {
    color: #718096;
    margin-bottom: 2rem;
}

.contact-form {
    display: flex;
    flex-direction: column;
    gap: 1.5rem;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
}

.form-group {
    display: flex;
    flex-direction: column;
}

.form-group label {
    color: #2d3748;
    font-weight: 600;
    margin-bottom: 0.5rem;
    font-size: 0.9rem;
}

.form-group input,
.form-group select,
.form-group textarea {
    padding: 0.75rem;
    border: 2px solid #e2e8f0;
    border-radius: 0.5rem;
    font-size: 1rem;
    transition: all 0.3s ease;
    background: white;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
}

.form-group input:disabled,
.form-group select:disabled,
.form-group textarea:disabled {
    background-color: #f7fafc;
    cursor: not-allowed;
}

.submit-btn {
    background: linear-gradient(135deg, #718096 0%, #2d3748 100%);
    color: white;
    padding: 1rem 2rem;
    border: none;
    border-radius: 0.5rem;
    font-size: 1.1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 0.5rem;
}

.submit-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 10px 25px rgba(102, 126, 234, 0.3);
}

.submit-btn:disabled {
    opacity: 0.7;
    cursor: not-allowed;
    transform: none;
}

/* Mensagens de Feedback */
.success-message,
.error-message {
    padding: 1rem;
    border-radius: 0.5rem;
    display: flex;
    align-items: center;
    gap: 0.5rem;
    margin-bottom: 1rem;
}

.success-message {
    background: #f0fff4;
    color: #22543d;
    border: 1px solid #9ae6b4;
}

.error-message {
    background: #fed7d7;
    color: #742a2a;
    border: 1px solid #feb2b2;
}

/* Informações de Contato */
.contact-info {
    background: white;
    padding: 3rem;
    border-radius: 1rem;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    height: fit-content;
}

.contact-info h2 {
    color: #2d3748;
    font-size: 2rem;
    margin-bottom: 0.5rem;
}

.contact-info>p {
    color: #718096;
    margin-bottom: 2rem;
}

.contact-item {
    display: flex;
    align-items: flex-start;
    gap: 1rem;
    margin-bottom: 2rem;
    padding-bottom: 2rem;
    border-bottom: 1px solid #e2e8f0;
}

.contact-item:last-of-type {
    border-bottom: none;
    margin-bottom: 2rem;
}

.contact-icon {
    background: linear-gradient(135deg, #718096 0%, #2d3748 100%);
    color: white;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 1.2rem;
    flex-shrink: 0;
}

.contact-details h3 {
    color: #2d3748;
    font-size: 1.1rem;
    margin-bottom: 0.5rem;
}

.contact-details p {
    color: #718096;
    line-height: 1.6;
}

.whatsapp-btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    background: #25d366;
    color: white;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    text-decoration: none;
    font-weight: 600;
    margin-top: 0.5rem;
    transition: all 0.3s ease;
}

.whatsapp-btn:hover {
    background: #22c55e;
    transform: translateY(-2px);
    box-shadow: 0 5px 15px rgba(37, 211, 102, 0.3);
}

/* Redes Sociais */
.social-media {
    margin-top: 2rem;
    padding-top: 2rem;
    border-top: 1px solid #e2e8f0;
}

.social-media h3 {
    color: #2d3748;
    font-size: 1.1rem;
    margin-bottom: 1rem;
}

.social-icons {
    display: flex;
    gap: 1rem;
}

.social-icon {
    width: 45px;
    height: 45px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    text-decoration: none;
    transition: all 0.3s ease;
    font-size: 1.2rem;
}

.social-icon:hover {
    transform: translateY(-3px);
    box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
}

.social-icon.facebook {
    background: #1877f2;
}

.social-icon.instagram {
    background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
}

.social-icon.linkedin {
    background: #0077b5;
}

.social-icon.twitter {
    background: #1da1f2;
}

/* Animações */
.fade-in {
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.6s ease;
}

.fade-in.animate {
    opacity: 1;
    transform: translateY(0);
}

/* Responsividade */
@media (max-width: 768px) {
    .hero-content h1 {
        font-size: 2.5rem;
    }

    .contact-grid {
        grid-template-columns: 1fr;
        gap: 2rem;
    }

    .contact-form-container,
    .contact-info {
        padding: 2rem;
    }

    .contact-section {
        padding: 4rem 0;
    }

    .form-row {
        grid-template-columns: 1fr;
    }

    .social-icons {
        justify-content: center;
    }
}
</style>
