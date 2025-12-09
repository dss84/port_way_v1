// src/composables/useIntersectionObserver.js
import { ref, onMounted, onUnmounted } from 'vue'

export function useIntersectionObserver(options = {}) {
    const isVisible = ref(false)
    const targetElement = ref(null)

    let observer = null

    const defaultOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px',
        ...options
    }

    onMounted(() => {
        if (targetElement.value) {
            observer = new IntersectionObserver(([entry]) => {
                if (entry.isIntersecting) {
                    isVisible.value = true
                    // Opcional: parar de observar após primeira intersecção
                    if (options.once !== false) {
                        observer.unobserve(targetElement.value)
                    }
                } else if (options.once === false) {
                    isVisible.value = false
                }
            }, defaultOptions)

            observer.observe(targetElement.value)
        }
    })

    onUnmounted(() => {
        if (observer && targetElement.value) {
            observer.unobserve(targetElement.value)
        }
    })

    return {
        isVisible,
        targetElement
    }
}