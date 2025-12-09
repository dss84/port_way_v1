// src/utils/seo.js

// Configurações SEO centralizadas para fácil gerenciamento
export const seoConfig = {
    siteName: '1Way Seguros',
    siteUrl: 'https://1wayseguros.com.br', // Substitua pelo seu domínio real
    defaultTitle: '1Way Seguros - Proteção Completa para Você e Sua Família',
    defaultDescription: 'Compare e contrate seguros online de forma fácil e segura. Seguro auto, residencial, vida, empresarial e muito mais. Atendimento especializado.',
    defaultKeywords: 'seguros online, seguro auto, seguro residencial, seguro vida, seguro empresarial, cotação seguros, corretora de seguros, 1way seguros',
    author: '1Way Seguros',
    twitterHandle: '@1wayseguros', // Substitua pelo seu Twitter
    facebookPage: 'https://facebook.com/1wayseguros', // Substitua pelo seu Facebook
    linkedinPage: 'https://linkedin.com/company/1wayseguros' // Substitua pelo seu LinkedIn
};

// Função para gerar meta tags completas para cada página
export function generateMetaTags(pageData = {}) {
    const {
        title = seoConfig.defaultTitle,
        description = seoConfig.defaultDescription,
        keywords = seoConfig.defaultKeywords,
        image = '/images/og-default.jpg', // Imagem padrão para Open Graph/Twitter Card
        url = '',
        type = 'website'
    } = pageData;

    // Garante que o título sempre contenha o nome do site
    const finalTitle = title.includes(seoConfig.siteName) ? title : `${title} | ${seoConfig.siteName}`;
    const absoluteImageUrl = `${seoConfig.siteUrl}${image.startsWith('/') ? image : '/' + image}`;
    const absoluteUrl = `${seoConfig.siteUrl}${url.startsWith('/') ? url : '/' + url}`;

    return {
        title: finalTitle,
        meta: [
            // Meta tags básicas para SEO
            { name: 'description', content: description },
            { name: 'keywords', content: keywords },
            { name: 'author', content: seoConfig.author },
            { name: 'robots', content: 'index, follow' },
            { name: 'viewport', content: 'width=device-width, initial-scale=1.0' },

            // Open Graph tags (para compartilhamento em redes sociais como Facebook, LinkedIn)
            { property: 'og:title', content: finalTitle },
            { property: 'og:description', content: description },
            { property: 'og:image', content: absoluteImageUrl },
            { property: 'og:url', content: absoluteUrl },
            { property: 'og:type', content: type },
            { property: 'og:site_name', content: seoConfig.siteName },
            { property: 'og:locale', content: 'pt_BR' },

            // Twitter Card tags (para compartilhamento no Twitter)
            { name: 'twitter:card', content: 'summary_large_image' }, // ou 'summary' para imagem pequena
            { name: 'twitter:site', content: seoConfig.twitterHandle },
            { name: 'twitter:title', content: finalTitle },
            { name: 'twitter:description', content: description },
            { name: 'twitter:image', content: absoluteImageUrl },

            // Outras tags úteis (ex: cor tema para mobile)
            { name: 'theme-color', content: '#000000' }, // Cor principal do seu site
            { name: 'msapplication-TileColor', content: '#000000' } // Para Windows Phone
        ]
    };
}