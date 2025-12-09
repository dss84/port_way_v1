<!-- src/components/Contact.vue -->
<template>
    <section id="contact" class="contact-section" aria-labelledby="contactMainHeading">
        <div class="container">
            <!-- Cabeçalho da Seção -->
            <header class="section-header">
                <h2 id="contactMainHeading" class="section-title">Entre em Contato</h2>
                <p class="section-subtitle">
                    Sua proteção ideal começa aqui. Fale com a <strong>1Way Seguros</strong> e descubra soluções
                    personalizadas para sua
                    total tranquilidade.
                </p>
            </header>

            <div class="contact-content">
                <!-- Informações de Contato -->
                <aside class="contact-info" role="complementary" aria-labelledby="contactInfoHeading">
                    <h3 id="contactInfoHeading" class="contact-info-title">Informações de Contato</h3>
                    <p class="contact-description">
                        Fale com a <strong>1Way Seguros</strong>! Nossos especialistas oferecem consultoria gratuita e
                        cotações
                        personalizadas para sua proteção.
                    </p>

                    <address class="contact-list">
                        <div class="contact-item" itemscope itemtype="https://schema.org/ContactPoint">
                            <div class="contact-icon" aria-hidden="true">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
                                        fill="currentColor" />
                                </svg>
                            </div>
                            <div class="contact-details">
                                <h4 class="contact-label">Telefone</h4>
                                <a href="tel:+554831120992" class="contact-value" itemprop="telephone"
                                    aria-label="Ligar para (48) 3112-0992">
                                    (48) 3112-0992
                                </a>
                                <span class="contact-note">Atendimento de segunda a sexta, 9h às 18h</span>
                            </div>
                        </div>

                        <div class="contact-item" itemscope itemtype="https://schema.org/ContactPoint">
                            <div class="contact-icon" aria-hidden="true">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"
                                        fill="currentColor" />
                                </svg>
                            </div>
                            <div class="contact-details">
                                <h4 class="contact-label">E-mail</h4>
                                <a href="mailto:atendimento@1wayseguros.com.br" class="contact-value" itemprop="email"
                                    aria-label="Enviar e-mail para atendimento@1wayseguros.com.br">
                                    atendimento@1wayseguros.com.br
                                </a>
                                <span class="contact-note">Resposta em até 1 dia útil</span>
                            </div>
                        </div>

                        <div class="contact-item" itemscope itemtype="https://schema.org/PostalAddress">
                            <div class="contact-icon" aria-hidden="true">
                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                                    xmlns="http://www.w3.org/2000/svg">
                                    <path
                                        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"
                                        fill="currentColor" />
                                </svg>
                            </div>
                            <div class="contact-details">
                                <h4 class="contact-label">Endereço</h4>
                                <address class="contact-value" itemprop="address">
                                    <span itemprop="streetAddress">Rua Fúlvio Aducci, 627 - sala 405 -
                                        Estreito</span><br>
                                    <span itemprop="addressLocality">Florianópolis</span>,
                                    <span itemprop="addressRegion">SC</span> -
                                    <span itemprop="postalCode">88075-001</span>
                                </address>
                                <span class="contact-note">Atendimento presencial</span>
                            </div>
                        </div>
                    </address>
                </aside>

                <!-- Formulário de Contato -->
                <div class="contact-form-container">
                    <form class="contact-form" action="https://formspree.io/f/movkpkrk" method="POST">
                        <fieldset>
                            <legend class="sr-only">Formulário de Contato para Cotação de Seguros</legend>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="name" class="form-label">Nome Completo *</label>
                                    <input type="text" id="name" name="name" v-model="form.name" class="form-input"
                                        placeholder="Digite seu nome completo" required autocomplete="name"
                                        aria-describedby="name-error">
                                    <span id="name-error" class="error-message" v-if="errors.name">{{ errors.name
                                        }}</span>
                                </div>

                                <div class="form-group">
                                    <label for="email" class="form-label">E-mail *</label>
                                    <input type="email" id="email" name="email" v-model="form.email" class="form-input"
                                        placeholder="seu@email.com" required autocomplete="email"
                                        aria-describedby="email-error">
                                    <span id="email-error" class="error-message" v-if="errors.email">{{ errors.email
                                        }}</span>
                                </div>
                            </div>

                            <div class="form-row">
                                <div class="form-group">
                                    <label for="phone" class="form-label">Telefone *</label>
                                    <input type="tel" id="phone" name="phone" v-model="form.phone" class="form-input"
                                        placeholder="(11) 99999-9999" required autocomplete="tel"
                                        aria-describedby="phone-error">
                                    <span id="phone-error" class="error-message" v-if="errors.phone">{{ errors.phone
                                        }}</span>
                                </div>

                                <div class="form-group">
                                    <label for="subject" class="form-label">Tipo de Seguro</label>
                                    <select id="subject" name="subject" v-model="form.subject" class="form-input"
                                        aria-describedby="subject-help">
                                        <option value="">Selecione o tipo de seguro</option>
                                        <option value="auto">Seguro Auto</option>
                                        <option value="residencial">Seguro Residencial</option>
                                        <option value="vida">Seguro de Vida</option>
                                        <option value="empresarial">Seguro Empresarial</option>
                                        <option value="outros">Outros Seguros</option>
                                    </select>
                                    <span id="subject-help" class="form-help">Ajuda-nos a direcionar melhor seu
                                        atendimento</span>
                                </div>
                            </div>

                            <div class="form-group">
                                <label for="message" class="form-label">Mensagem</label>
                                <textarea id="message" name="message" v-model="form.message" class="form-textarea"
                                    rows="5"
                                    placeholder="Conte-nos sobre suas necessidades de proteção. Quanto mais detalhes, melhor poderemos ajudá-lo com a cotação ideal."
                                    aria-describedby="message-help"></textarea>
                                <span id="message-help" class="form-help">Opcional: Descreva suas necessidades
                                    específicas de seguro</span>
                            </div>

                            <div class="form-actions">
                                <button type="submit" class="submit-button" :disabled="isSubmitting"
                                    :aria-label="isSubmitting ? 'Enviando formulário...' : 'Enviar solicitação de cotação'">
                                    <span v-if="!isSubmitting">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                                            xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                            <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z" fill="currentColor" />
                                        </svg>
                                        Solicitar Cotação Gratuita
                                    </span>
                                    <span v-else>
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"
                                            xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                                            <circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="2"
                                                fill="none" />
                                            <path d="M12 6v6l4 2" stroke="currentColor" stroke-width="2" />
                                        </svg>
                                        Enviando...
                                    </span>
                                </button>

                                <p class="form-disclaimer">
                                    <small>
                                        * Campos obrigatórios. Seus dados estão protegidos pela
                                        <a href="/politica-privacidade" rel="noopener">Lei Geral de Proteção de Dados
                                            (LGPD)</a>.
                                        <strong>Cotação 100% gratuita e sem compromisso.</strong>
                                    </small>
                                </p>
                            </div>
                        </fieldset>
                    </form>
                </div>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: 'ContactSection',
    data() {
        return {
            form: {
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: ''
            },
            errors: {},
            isSubmitting: false
        }
    },
    methods: {
        validateForm() {
            this.errors = {};

            if (!this.form.name.trim()) {
                this.errors.name = 'Nome é obrigatório';
            }

            if (!this.form.email.trim()) {
                this.errors.email = 'E-mail é obrigatório';
            } else if (!this.isValidEmail(this.form.email)) {
                this.errors.email = 'E-mail inválido';
            }

            if (!this.form.phone.trim()) {
                this.errors.phone = 'Telefone é obrigatório';
            }

            return Object.keys(this.errors).length === 0;
        },

        isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        },

        // async submitForm() {
        //     if (!this.validateForm()) {
        //         return;
        //     }

        //     this.isSubmitting = true;

        //     try {
        //         // Aqui você implementaria o envio do formulário
        //         console.log('Formulário enviado:', this.form);

        //         // Simular delay de envio
        //         await new Promise(resolve => setTimeout(resolve, 2000));

        //         // Reset do formulário após sucesso
        //         this.form = {
        //             name: '',
        //             email: '',
        //             phone: '',
        //             subject: '',
        //             message: ''
        //         };

        //         alert('Mensagem enviada com sucesso! Entraremos em contato em breve.');

        //     } catch (error) {
        //         console.error('Erro ao enviar formulário:', error);
        //         alert('Erro ao enviar mensagem. Tente novamente.');
        //     } finally {
        //         this.isSubmitting = false;
        //     }
        // }
    }
}
</script>

<style scoped>
@font-face {
    font-family: 'MinhaFontExclusiva';
    src: url('@/assets/fonts/HelveticaNowDisplay-Black.woff2') format('woff2'),
        url('@/assets/fonts/HelveticaNowDisplay-Black.woff') format('woff');
}

#contact {
    scroll-margin-top: 80px;
    /* Ajuste conforme a altura do seu cabeçalho fixo */
}

.contact-section {
    padding: 80px 0;
    margin: 0 0 -80px 0;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    position: relative;
}

.contact-section::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grid" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M 10 0 L 0 0 0 10" fill="none" stroke="%23e9ecef" stroke-width="0.5"/></pattern></defs><rect width="100" height="100" fill="url(%23grid)"/></svg>');
    opacity: 0.3;
    pointer-events: none;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
    position: relative;
    z-index: 1;
}

.section-header {
    text-align: center;
    margin-bottom: 60px;
}

.section-title {
    font-family: 'MinhaFontExclusiva', sans-serif;
    font-size: 2.5rem;
    font-weight: normal;
    color: #2c3e50;
    margin-bottom: 20px;
    position: relative;
}

.section-title::after {
    content: '';
    position: absolute;
    bottom: -10px;
    left: 50%;
    transform: translateX(-50%);
    width: 80px;
    height: 4px;
    background: linear-gradient(90deg, #969889, #000000);
    border-radius: 2px;
}

.section-subtitle {
    font-size: 1.2rem;
    color: #6c757d;
    max-width: 600px;
    margin: 0 auto;
    line-height: 1.6;
}

.contact-content {
    display: grid;
    grid-template-columns: 1fr 1.2fr;
    gap: 60px;
    align-items: start;
}

/* Informações de Contato */
.contact-info {
    background: white;
    padding: 40px 30px;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    border: 1px solid #e9ecef;
}

.contact-info-title {
    font-size: 1.5rem;
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 15px;
}

.contact-description {
    color: #6c757d;
    margin-bottom: 30px;
    line-height: 1.6;
}

.contact-list {
    font-style: normal;
}

.contact-item {
    display: flex;
    align-items: flex-start;
    gap: 20px;
    margin-bottom: 30px;
    padding: 20px;
    border-radius: 10px;
    transition: all 0.3s ease;
}

.contact-item:hover {
    background: #f8f9fa;
    transform: translateY(-2px);
}

.contact-icon {
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #969899, #000000);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: white;
    flex-shrink: 0;
}

.contact-details {
    flex: 1;
}

.contact-label {
    font-size: 1rem;
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 5px;
}

.contact-value {
    font-size: 1.1rem;
    color: #2c3e50;
    text-decoration: none;
    font-weight: 500;
    display: block;
    margin-bottom: 5px;
    transition: color 0.3s ease;
}

.contact-value:hover {
    color: #0056b3;
    text-decoration: underline;
}

.contact-note {
    font-size: 0.9rem;
    color: #6c757d;
    font-style: italic;
}

/* Formulário */
.contact-form-container {
    background: white;
    padding: 40px 30px;
    border-radius: 15px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
    border: 1px solid #e9ecef;
}

.contact-form fieldset {
    border: none;
    padding: 0;
    margin: 0;
}

.sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    padding: 0;
    margin: -1px;
    overflow: hidden;
    clip: rect(0, 0, 0, 0);
    white-space: nowrap;
    border: 0;
}

.form-row {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 20px;
}

.form-group {
    display: flex;
    flex-direction: column;
}

.form-label {
    font-size: 1rem;
    font-weight: 600;
    color: #2c3e50;
    margin-bottom: 8px;
}

.form-input,
.form-textarea {
    padding: 15px;
    border: 2px solid #e9ecef;
    border-radius: 8px;
    font-size: 1rem;
    transition: all 0.3s ease;
    background: white;
}

.form-input:focus,
.form-textarea:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
}

.form-input:invalid {
    border-color: #dc3545;
}

.form-textarea {
    resize: vertical;
    min-height: 120px;
}

.form-help {
    font-size: 0.875rem;
    color: #6c757d;
    margin-top: 5px;
}

.error-message {
    color: #dc3545;
    font-size: 0.875rem;
    margin-top: 5px;
}

.form-actions {
    margin-top: 30px;
    text-align: center;
}

.submit-button {
    background: linear-gradient(135deg, #007bff, #0056b3);
    color: white;
    border: none;
    padding: 18px 40px;
    font-size: 1.1rem;
    font-weight: 600;
    border-radius: 50px;
    cursor: pointer;
    transition: all 0.3s ease;
    display: inline-flex;
    align-items: center;
    gap: 10px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    box-shadow: 0 4px 15px rgba(0, 123, 255, 0.3);
}

.submit-button:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(0, 123, 255, 0.4);
}

.submit-button:disabled {
    opacity: 0.7;
    cursor: not-allowed;
}

.form-disclaimer {
    margin-top: 20px;
    text-align: center;
    color: #6c757d;
    line-height: 1.5;
}

.form-disclaimer a {
    color: #007bff;
    text-decoration: none;
}

.form-disclaimer a:hover {
    text-decoration: underline;
}

/* Responsividade */
@media (max-width: 992px) {
    .contact-content {
        grid-template-columns: 1fr;
        gap: 40px;
    }
}

@media (max-width: 768px) {
    .contact-section {
        padding: 60px 0;
    }

    .contact-info,
    .contact-form-container {
        padding: 30px 20px;
    }

    .form-row {
        grid-template-columns: 1fr;
        gap: 0;
    }

    .section-header {
        margin-bottom: 40px;
    }

    .section-title {
        font-size: 2rem;
    }
}

@media (max-width: 480px) {
    .container {
        padding: 0 16px;
    }

    .contact-item {
        flex-direction: column;
        text-align: center;
        gap: 12px;
    }

    .contact-icon {
        align-self: center;
    }

    .submit-button {
        padding: 15px 30px;
        font-size: 1rem;
    }
}
</style>