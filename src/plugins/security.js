// src/plugins/security.js

/**
 * Plugin de Segurança para Vue.js
 * Adiciona headers de segurança e validações
 */

export const SecurityPlugin = {
    install(app, options = {}) {

        // Configurações padrão
        const defaultConfig = {
            enableCSP: true,
            enableXSSProtection: true,
            enableClickjackProtection: true,
            logSecurityEvents: true
        };

        const config = { ...defaultConfig, ...options };

        // Adiciona meta tags de segurança
        const addSecurityMeta = () => {
            const metaTags = [
                {
                    'http-equiv': 'X-Content-Type-Options',
                    content: 'nosniff'
                },
                {
                    'http-equiv': 'X-XSS-Protection',
                    content: '1; mode=block'
                },
                {
                    'http-equiv': 'Referrer-Policy',
                    content: 'strict-origin-when-cross-origin'
                }
            ];

            metaTags.forEach(tag => {
                const meta = document.createElement('meta');
                Object.keys(tag).forEach(key => {
                    meta.setAttribute(key, tag[key]);
                });
                document.head.appendChild(meta);
            });
        };

        // Detecta tentativas de XSS
        const detectXSS = () => {
            const suspiciousPatterns = [
                /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
                /javascript:/gi,
                /on\w+\s*=/gi
            ];

            const checkInput = (value) => {
                return suspiciousPatterns.some(pattern => pattern.test(value));
            };

            return { checkInput };
        };

        // Valida URLs
        const validateURL = (url) => {
            try {
                const urlObj = new URL(url);
                // Só permite HTTPS em produção
                if (process.env.NODE_ENV === 'production' && urlObj.protocol !== 'https:') {
                    return false;
                }
                return true;
            } catch {
                return false;
            }
        };

        // Sanitiza dados de entrada
        const sanitizeInput = (input) => {
            if (typeof input !== 'string') return input;

            return input
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#x27;')
                .replace(/\//g, '&#x2F;');
        };

        // Log de eventos de segurança
        const logSecurityEvent = (event, details) => {
            if (config.logSecurityEvents) {
                console.warn(`🔒 Security Event: ${event}`, details);
            }
        };

        // Adiciona métodos globais ao app
        app.config.globalProperties.$security = {
            detectXSS: detectXSS(),
            validateURL,
            sanitizeInput,
            logSecurityEvent
        };

        // Inicializa meta tags
        if (typeof window !== 'undefined') {
            addSecurityMeta();
        }

        // Intercepta navegação para validar URLs
        app.mixin({
            beforeRouteEnter(to, from, next) {
                if (to.path && !validateURL(`${window.location.origin}${to.path}`)) {
                    logSecurityEvent('Invalid URL Navigation', { to: to.path });
                    next('/');
                } else {
                    next();
                }
            }
        });
    }
};

// Composable para usar em components
export function useSecurity() {
    const sanitize = (input) => {
        if (typeof input !== 'string') return input;
        return input
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#x27;');
    };

    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    const validatePhone = (phone) => {
        const phoneRegex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
        return phoneRegex.test(phone);
    };

    return {
        sanitize,
        validateEmail,
        validatePhone
    };
}