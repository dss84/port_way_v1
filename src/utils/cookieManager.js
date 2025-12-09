// src/utils/cookieManager.js

class CookieManager {
    constructor() {
        this.consentCookieName = 'way_seguros_cookie_consent';
        this.preferencesCookieName = 'way_seguros_cookie_preferences';
        this.consentVersion = '1.0';
    }

    /**
     * Define um cookie
     * @param {string} name - Nome do cookie
     * @param {string} value - Valor do cookie
     * @param {number} days - Dias para expirar
     */
    setCookie(name, value, days = 365) {
        const expires = new Date();
        expires.setTime(expires.getTime() + (days * 24 * 60 * 60 * 1000));

        document.cookie = `${name}=${value};expires=${expires.toUTCString()};path=/;SameSite=Strict;Secure`;
    }

    /**
     * Obtém um cookie
     * @param {string} name - Nome do cookie
     * @returns {string|null} - Valor do cookie ou null
     */
    getCookie(name) {
        const nameEQ = name + "=";
        const ca = document.cookie.split(';');

        for (let i = 0; i < ca.length; i++) {
            let c = ca[i];
            while (c.charAt(0) === ' ') c = c.substring(1, c.length);
            if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
        }
        return null;
    }

    /**
     * Remove um cookie
     * @param {string} name - Nome do cookie
     */
    deleteCookie(name) {
        document.cookie = `${name}=;expires=Thu, 01 Jan 1970 00:00:00 UTC;path=/;`;
    }

    /**
     * Verifica se o usuário já deu consentimento
     * @returns {boolean}
     */
    hasConsent() {
        const consent = this.getCookie(this.consentCookieName);
        return consent === this.consentVersion;
    }

    /**
     * Define o consentimento do usuário
     * @param {Object} preferences - Preferências de cookies
     */
    setConsent(preferences) {
        // Salva o consentimento
        this.setCookie(this.consentCookieName, this.consentVersion, 365);

        // Salva as preferências
        this.setCookie(this.preferencesCookieName, JSON.stringify({
            ...preferences,
            timestamp: new Date().toISOString(),
            version: this.consentVersion
        }), 365);

        // Remove cookies não autorizados
        this.cleanupCookies(preferences);
    }

    /**
     * Obtém as preferências salvas
     * @returns {Object}
     */
    getPreferences() {
        const preferences = this.getCookie(this.preferencesCookieName);

        if (preferences) {
            try {
                return JSON.parse(preferences);
            } catch (e) {
                console.error('Erro ao parsear preferências de cookies:', e);
            }
        }

        // Retorna preferências padrão
        return {
            essential: true,
            analytics: false,
            marketing: false
        };
    }

    /**
     * Remove cookies não autorizados
     * @param {Object} preferences - Preferências atuais
     */
    cleanupCookies(preferences) {
        // Lista de cookies de analytics para remover se não autorizado
        const analyticsCookies = [
            '_ga', '_ga_*', '_gid', '_gat', '_gtag_*',
            '__utma', '__utmb', '__utmc', '__utmt', '__utmz'
        ];

        // Lista de cookies de marketing para remover se não autorizado
        const marketingCookies = [
            '_fbp', '_fbc', 'fr', 'tr', '_gcl_*', 'ads-id',
            '__Secure-*', '__Host-*'
        ];

        if (!preferences.analytics) {
            this.removeCookiesByPattern(analyticsCookies);
        }

        if (!preferences.marketing) {
            this.removeCookiesByPattern(marketingCookies);
        }
    }

    /**
     * Remove cookies por padrão
     * @param {Array} patterns - Padrões de nomes de cookies
     */
    removeCookiesByPattern(patterns) {
        const cookies = document.cookie.split(';');

        cookies.forEach(cookie => {
            const cookieName = cookie.split('=')[0].trim();

            patterns.forEach(pattern => {
                if (pattern.includes('*')) {
                    const regex = new RegExp(pattern.replace('*', '.*'));
                    if (regex.test(cookieName)) {
                        this.deleteCookie(cookieName);
                    }
                } else if (cookieName === pattern) {
                    this.deleteCookie(cookieName);
                }
            });
        });
    }

    /**
     * Revoga o consentimento
     */
    revokeConsent() {
        this.deleteCookie(this.consentCookieName);
        this.deleteCookie(this.preferencesCookieName);

        // Remove todos os cookies não essenciais
        this.cleanupCookies({
            essential: true,
            analytics: false,
            marketing: false
        });
    }

    /**
     * Verifica se um tipo específico de cookie está autorizado
     * @param {string} type - Tipo do cookie (analytics, marketing)
     * @returns {boolean}
     */
    isAllowed(type) {
        if (type === 'essential') return true;

        const preferences = this.getPreferences();
        return preferences[type] || false;
    }

    /**
     * Obtém informações de debug sobre cookies
     * @returns {Object}
     */
    getDebugInfo() {
        return {
            hasConsent: this.hasConsent(),
            preferences: this.getPreferences(),
            allCookies: document.cookie,
            consentVersion: this.consentVersion
        };
    }
}

// Instância singleton
export const cookieManager = new CookieManager();

// Exporta também a classe para casos específicos
export default CookieManager;