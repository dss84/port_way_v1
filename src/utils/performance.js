// src/utils/performance.js

// Debounce function para otimizar eventos
export function debounce(func, wait) {
    let timeout
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout)
            func(...args)
        }
        clearTimeout(timeout)
        timeout = setTimeout(later, wait)
    }
}

// Throttle function para scroll events
export function throttle(func, limit) {
    let inThrottle
    return function () {
        const args = arguments
        const context = this
        if (!inThrottle) {
            func.apply(context, args)
            inThrottle = true
            setTimeout(() => inThrottle = false, limit)
        }
    }
}

// Preload crítico de recursos
export function preloadCriticalResources() {
    // Preload fontes críticas
    const fontUrls = [
        'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap'
    ]

    fontUrls.forEach(url => {
        const link = document.createElement('link')
        link.rel = 'preload'
        link.as = 'style'
        link.href = url
        document.head.appendChild(link)

        // Carrega a fonte após preload
        setTimeout(() => {
            link.rel = 'stylesheet'
        }, 0)
    })
}

// Lazy load de componentes não críticos
export const lazyLoadComponent = (componentLoader) => {
    return () => ({
        component: componentLoader(),
        loading: {
            template: '<div class="loading-placeholder">Carregando...</div>'
        },
        error: {
            template: '<div class="error-placeholder">Erro ao carregar componente</div>'
        },
        delay: 200,
        timeout: 10000
    })
}

// Otimização de imagens
export function optimizeImage(src, width = 800, quality = 85) {
    // Para produção, você integraria com um serviço como Cloudinary
    // Por enquanto, retorna a imagem original
    return src
}

// Critical CSS injection
export function injectCriticalCSS() {
    const criticalCSS = `
    /* Critical CSS inline */
    body { margin: 0; font-family: 'Inter', sans-serif; }
    .header { position: fixed; top: 0; width: 100%; z-index: 1000; }
    .hero-section { min-height: 100vh; display: flex; align-items: center; }
  `

    const style = document.createElement('style')
    style.textContent = criticalCSS
    document.head.insertBefore(style, document.head.firstChild)
}