const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const Category = require('../models/Category');
const BlogPost = require('../models/BlogPost');

/**
 * Generate XML sitemap
 * @route GET /sitemap.xml
 */
router.get('/sitemap.xml', async (req, res) => {
    try {
        const baseUrl = process.env.CLIENT_URL || 'https://techsavvy-review.com';

        // Static pages
        const staticPages = [
            { url: '/', changefreq: 'daily', priority: 1.0 },
            { url: '/about', changefreq: 'monthly', priority: 0.8 },
            { url: '/contact', changefreq: 'monthly', priority: 0.8 },
            { url: '/deals', changefreq: 'daily', priority: 0.9 },
            { url: '/blog', changefreq: 'daily', priority: 0.9 }
        ];

        // Get all products
        const products = await Product.find({ status: 'published' })
            .select('slug updatedAt')
            .lean();

        // Get all categories
        const categories = await Category.find()
            .select('slug updatedAt')
            .lean();

        // Get all blog posts (if BlogPost model exists)
        let blogPosts = [];
        try {
            blogPosts = await BlogPost.find({ status: 'published' })
                .select('slug updatedAt')
                .lean();
        } catch (err) {
            // BlogPost model might not exist
        }

        // Build XML
        let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
        xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

        // Add static pages
        staticPages.forEach(page => {
            xml += '  <url>\n';
            xml += `    <loc>${baseUrl}${page.url}</loc>\n`;
            xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
            xml += `    <priority>${page.priority}</priority>\n`;
            xml += '  </url>\n';
        });

        // Add products
        products.forEach(product => {
            xml += '  <url>\n';
            xml += `    <loc>${baseUrl}/products/${product.slug}</loc>\n`;
            xml += `    <lastmod>${product.updatedAt.toISOString()}</lastmod>\n`;
            xml += '    <changefreq>weekly</changefreq>\n';
            xml += '    <priority>0.9</priority>\n';
            xml += '  </url>\n';
        });

        // Add categories
        categories.forEach(category => {
            xml += '  <url>\n';
            xml += `    <loc>${baseUrl}/categories/${category.slug}</loc>\n`;
            xml += `    <lastmod>${category.updatedAt.toISOString()}</lastmod>\n`;
            xml += '    <changefreq>weekly</changefreq>\n';
            xml += '    <priority>0.8</priority>\n';
            xml += '  </url>\n';
        });

        // Add blog posts
        blogPosts.forEach(post => {
            xml += '  <url>\n';
            xml += `    <loc>${baseUrl}/blog/${post.slug}</loc>\n`;
            xml += `    <lastmod>${post.updatedAt.toISOString()}</lastmod>\n`;
            xml += '    <changefreq>monthly</changefreq>\n';
            xml += '    <priority>0.7</priority>\n';
            xml += '  </url>\n';
        });

        xml += '</urlset>';

        res.header('Content-Type', 'application/xml');
        res.send(xml);
    } catch (error) {
        console.error('Sitemap generation error:', error);
        res.status(500).send('Error generating sitemap');
    }
});

/**
 * Generate robots.txt
 * @route GET /robots.txt
 */
router.get('/robots.txt', (req, res) => {
    const baseUrl = process.env.CLIENT_URL || 'https://techsavvy-review.com';

    const robotsTxt = `# robots.txt for ${baseUrl}

User-agent: *
Allow: /

# Disallow admin and private areas
Disallow: /admin/
Disallow: /api/
Disallow: /login
Disallow: /register

# Allow images
Allow: /images/
Allow: /*.jpg$
Allow: /*.jpeg$
Allow: /*.png$
Allow: /*.webp$

# Sitemap
Sitemap: ${baseUrl}/sitemap.xml
`;

    res.header('Content-Type', 'text/plain');
    res.send(robotsTxt);
});

module.exports = router;
