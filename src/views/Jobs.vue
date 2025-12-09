<!-- src/components/Jobs.vue -->
<template>
    <section id="jobs" class="jobs-section">
        <div class="container">
            <!-- Cabeçalho Principal -->
            <div class="jobs-header">
                <h2 class="jobs-title">
                    Trabalhe Conosco
                </h2>
                <p class="jobs-subtitle">
                    Se você é um profissional motivado e orientado para atingir resultados, que busca superar desafios e
                    está pronto para uma nova oportunidade desafiadora setor de seguros, venha fazer parte da nossa
                    equipe!
                </p>
            </div>

            <!-- Alertas -->
            <div v-if="alert.show" :class="['alert', alert.type]">
                {{ alert.message }}
            </div>

            <!-- Formulário de Candidatura -->
            <div class="form-container">
                <h3 class="form-title">Candidate-se Agora</h3>

                <form @submit.prevent="submitApplication" class="application-form">
                    <div class="form-group">
                        <label for="name">Nome Completo</label>
                        <input type="text" id="name" v-model="name" name="name" placeholder="Digite seu nome completo"
                            required :disabled="isSubmitting">
                    </div>

                    <div class="form-group">
                        <label for="email">E-mail</label>
                        <input type="email" id="email" v-model="email" name="email" placeholder="Digite seu e-mail"
                            required :disabled="isSubmitting">
                    </div>

                    <div class="form-group">
                        <label for="phone">Telefone</label>
                        <input type="tel" id="phone" v-model="phone" name="phone" placeholder="Digite seu telefone"
                            required :disabled="isSubmitting">
                    </div>

                    <div class="form-group">
                        <label for="message">Mensagem</label>
                        <textarea id="message" v-model="message" name="message"
                            placeholder="Porque você gostaria de trabalhar na 1Way Seguros?" rows="4" required
                            :disabled="isSubmitting">
            </textarea>
                    </div>

                    <div class="form-group">
                        <label for="resume">Currículo (PDF - máx. 5MB)</label>
                        <input type="file" id="resume" name="resume" @change="handleFileUpload" accept=".pdf" required
                            :disabled="isSubmitting">
                        <small class="file-info">Apenas arquivos PDF até 5MB são aceitos</small>
                    </div>

                    <button type="submit" class="submit-btn" :disabled="isSubmitting">
                        <span v-if="isSubmitting">Enviando...</span>
                        <span v-else>Enviar Candidatura</span>
                    </button>
                </form>
            </div>
        </div>
    </section>
</template>

<script>
export default {
    name: 'Jobs',
    data() {
        return {
            name: '',
            email: '',
            phone: '',
            message: '',
            resume: null, // Objeto File
            isSubmitting: false,
            alert: {
                show: false,
                type: '',
                message: ''
            },
            alertTimeout: null // Para armazenar o ID do timeout e poder limpá-lo
        }
    },
    methods: {
        showAlert(type, message) {
            this.alert = {
                show: true,
                type: type,
                message: message
            };

            clearTimeout(this.alertTimeout); // Limpa timeout anterior, se houver
            this.alertTimeout = setTimeout(() => {
                this.alert.show = false;
            }, 5000);
        },

        validateForm() {
            this.alert.show = false; // Resetar alerta antes de validar

            // Validar nome
            if (!this.name.trim() || this.name.trim().length < 2) {
                this.showAlert('error', 'Nome deve ter pelo menos 2 caracteres');
                return false;
            }

            // Validar email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(this.email)) {
                this.showAlert('error', 'Por favor, insira um e-mail válido');
                return false;
            }

            // Validar telefone (permite espaços, parênteses e hífens)
            const phoneCleaned = this.phone.replace(/\D/g, ''); // Remove tudo que não for dígito
            if (phoneCleaned.length < 10 || phoneCleaned.length > 11) { // Mínimo 10 (DD+8 digitos), Máximo 11 (DD+9 digitos)
                this.showAlert('error', 'Por favor, insira um telefone válido com DDD (10 ou 11 dígitos).');
                return false;
            }

            // Validar mensagem
            if (!this.message.trim() || this.message.trim().length < 10) {
                this.showAlert('error', 'Mensagem deve ter pelo menos 10 caracteres');
                return false;
            }

            // Validar arquivo
            if (!this.resume) {
                this.showAlert('error', 'Por favor, anexe seu currículo');
                return false;
            }

            return true;
        },

        handleFileUpload(event) {
            const file = event.target.files[0];

            if (!file) {
                this.resume = null;
                return;
            }

            // Verificar tipo de arquivo
            if (file.type !== 'application/pdf') {
                this.showAlert('error', 'Apenas arquivos PDF são aceitos');
                event.target.value = '';
                this.resume = null;
                return;
            }

            // Verificar tamanho do arquivo (5MB = 5 * 1024 * 1024 bytes)
            const maxSize = 5 * 1024 * 1024;
            if (file.size > maxSize) {
                this.showAlert('error', 'Arquivo muito grande. Tamanho máximo: 5MB');
                event.target.value = '';
                this.resume = null;
                return;
            }

            this.resume = file;
            this.showAlert('success', `Arquivo "${file.name}" carregado com sucesso!`);
        },

        // Dentro do seu objeto 'methods' no componente Jobs.vue

        async submitApplication() {
            if (!this.validateForm()) {
                return;
            }

            this.isSubmitting = true;
            this.alert.show = false;

            const formData = new FormData();
            formData.append('name', this.name);
            formData.append('email', this.email);
            formData.append('phone', this.phone);
            formData.append('message', this.message);
            formData.append('resume', this.resume); // 'resume' é o nome do campo do arquivo

            try {
                const jobsEndpoint = import.meta.env.VITE_JOBS_ENDPOINT || '/api/trabalhe-conosco';
                const response = await fetch(jobsEndpoint, {
                    method: 'POST',
                    body: formData,
                    credentials: jobsEndpoint.startsWith('http') ? 'include' : 'same-origin'
                });

                if (response.ok) {
                    this.showAlert('success', 'Candidatura enviada com sucesso! Entraremos em contato em breve.');
                    this.resetForm();
                } else {
                    const errorResult = await response.json().catch(() => ({}));
                    throw new Error(errorResult.message || 'Erro ao se comunicar com o servidor.');
                }
            } catch (error) {
                console.error('Erro ao enviar candidatura:', error);
                this.showAlert('error', error.message || 'Ocorreu um erro. Por favor, tente novamente.');
            } finally {
                this.isSubmitting = false;
            }
        },


        resetForm() {
            this.name = '';
            this.email = '';
            this.phone = '';
            this.message = '';
            this.resume = null;

            // Limpar input de arquivo
            const fileInput = document.getElementById('resume');
            if (fileInput) {
                fileInput.value = '';
            }
            // Garante que o alerta de sucesso/erro seja escondido após resetar
            this.alert.show = false;
        }
    }
}
</script>

<style scoped>
/* SEU CSS ORIGINAL AQUI - NENHUMA ALTERAÇÃO NECESSÁRIA */
.jobs-section {
    padding-top: 120px;
    padding-bottom: 80px;
    margin-bottom: -80px;
    background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
    min-height: 100vh;
}

.container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 20px;
}

.jobs-header {
    text-align: center;
    margin-bottom: 60px;
}

.jobs-title {
    font-size: 2.5rem;
    font-weight: 700;
    color: #1a202c;
    margin-bottom: 20px;
}

.jobs-subtitle {
    font-size: 1.1rem;
    color: #4a5568;
    max-width: 800px;
    margin: 0 auto;
    line-height: 1.6;
}

/* Alertas */
.alert {
    max-width: 600px;
    margin: 0 auto 30px auto;
    padding: 15px 20px;
    border-radius: 8px;
    font-weight: 500;
    text-align: center;
    animation: slideDown 0.3s ease;
}

.alert.success {
    background-color: #d4edda;
    color: #155724;
    border: 1px solid #c3e6cb;
}

.alert.error {
    background-color: #f8d7da;
    color: #721c24;
    border: 1px solid #f5c6cb;
}

@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-20px);
    }

    to {
        opacity: 1;
        transform: translateY(0);
    }
}

.form-container {
    background: white;
    border-radius: 12px;
    padding: 40px;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
    max-width: 600px;
    margin: 0 auto;
}

.form-title {
    font-size: 1.8rem;
    font-weight: 600;
    color: #1a202c;
    margin-bottom: 30px;
    text-align: center;
}

.application-form {
    display: flex;
    flex-direction: column;
    gap: 20px;
}

.form-group {
    display: flex;
    flex-direction: column;
}

.form-group label {
    font-weight: 600;
    color: #2d3748;
    margin-bottom: 8px;
    font-size: 0.9rem;
}

.form-group input,
.form-group textarea {
    padding: 12px 16px;
    border: 2px solid #e2e8f0;
    border-radius: 8px;
    font-size: 1rem;
    transition: all 0.3s ease;
    background: #f8fafc;
}

.form-group input:focus,
.form-group textarea:focus {
    outline: none;
    border-color: #3182ce;
    background: white;
    box-shadow: 0 0 0 3px rgba(49, 130, 206, 0.1);
}

.form-group input:disabled,
.form-group textarea:disabled {
    background-color: #f7fafc;
    cursor: not-allowed;
    opacity: 0.6;
}

.form-group textarea {
    resize: vertical;
    min-height: 100px;
}

.file-info {
    color: #718096;
    font-size: 0.85rem;
    margin-top: 5px;
}

.submit-btn {
    background: linear-gradient(135deg, #3182ce 0%, #2c5aa0 100%);
    color: white;
    padding: 15px 30px;
    border: none;
    border-radius: 8px;
    font-size: 1.1rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-top: 20px;
}

.submit-btn:hover:not(:disabled) {
    transform: translateY(-2px);
    box-shadow: 0 8px 25px rgba(49, 130, 206, 0.3);
}

.submit-btn:disabled {
    background: #a0aec0;
    cursor: not-allowed;
    transform: none;
    box-shadow: none;
}

@media (max-width: 768px) {
    .jobs-title {
        font-size: 2rem;
    }

    .form-container {
        padding: 30px 20px;
        margin: 0 20px;
    }
}

@media (max-width: 480px) {
    .container {
        padding: 0 16px;
    }

    .jobs-title {
        font-size: 1.8rem;
    }

    .form-container {
        padding: 20px;
    }
}
</style>
