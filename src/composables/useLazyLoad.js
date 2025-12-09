// src/composables/useLazyLoad.js
import { ref, onMounted } from 'vue'

export function useLazyLoad() {
    const imageLoaded = ref(false)
    const imageError = ref(false)

    const loadImage = (src) => {
        return new Promise((resolve, reject) => {
            const img = new Image()
            img.onload = () => {
                imageLoaded.value = true
                resolve(img)
            }
            img.onerror = () => {
                imageError.value = true
                reject(new Error('Failed to load image'))
            }
            img.src = src
        })
    }

    return {
        imageLoaded,
        imageError,
        loadImage
    }
}