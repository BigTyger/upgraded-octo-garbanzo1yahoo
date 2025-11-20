
/**
 * JavaScript-based 404 Error Handler
 * Handles missing pages and redirects users appropriately
 */

(function() {
    'use strict';
    
    // Configuration
    const CONFIG = {
        // Pages that should exist in your application
        validPages: [
            '/',
            '/index.html',
            '/card.html',
            '/style.css',
            '/script.js',
            '/cookies.js',
            '/404handler.js',
            '/config.txt',
            '/server.py',
            '/replit.md'
        ],
        
        // Default redirect for invalid URLs
        defaultRedirect: '/index.html',
        
        // Show 404 message instead of redirect (set to true)
        showErrorMessage: false,
        
        // Custom error message
        errorMessage: 'Page not found. Redirecting to homepage...'
    };
    
    /**
     * Check if current page exists
     */
    function checkPageExists() {
        const currentPath = window.location.pathname;
        
        // If it's a valid page, do nothing
        if (CONFIG.validPages.includes(currentPath)) {
            return;
        }
        
        // Handle invalid pages
        handleMissingPage(currentPath);
    }
    
    /**
     * Handle missing/invalid pages
     */
    function handleMissingPage(path) {
        console.warn(`404 Error: Page not found - ${path}`);
        
        if (CONFIG.showErrorMessage) {
            showErrorMessage();
        } else {
            redirectToHomepage();
        }
    }
    
    /**
     * Show custom 404 error message
     */
    function showErrorMessage() {
        // Create error overlay
        const errorOverlay = document.createElement('div');
        errorOverlay.innerHTML = `
            <div style="
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.8);
                display: flex;
                justify-content: center;
                align-items: center;
                z-index: 10000;
                font-family: 'Yahoo Sans', 'Helvetica Neue', Helvetica, Arial;
            ">
                <div style="
                    background: white;
                    padding: 40px;
                    border-radius: 8px;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.3);
                    text-align: center;
                    max-width: 400px;
                ">
                    <img src="https://s.yimg.com/rz/p/yahoo_frontpage_en-US_s_f_p_bestfit_frontpage_2x.png" 
                         alt="Yahoo" style="height: 40px; margin-bottom: 20px;">
                    <h2 style="color: #333; margin-bottom: 15px;">Page Not Found</h2>
                    <p style="color: #666; margin-bottom: 25px;">${CONFIG.errorMessage}</p>
                    <button onclick="window.location.href='${CONFIG.defaultRedirect}'" style="
                        background: #6001D2;
                        color: white;
                        border: none;
                        padding: 12px 24px;
                        border-radius: 25px;
                        cursor: pointer;
                        font-size: 16px;
                    ">Go to Homepage</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(errorOverlay);
        
        // Auto redirect after 5 seconds
        setTimeout(() => {
            window.location.href = CONFIG.defaultRedirect;
        }, 5000);
    }
    
    /**
     * Redirect to homepage immediately
     */
    function redirectToHomepage() {
        // Add a small delay to prevent infinite redirects
        setTimeout(() => {
            window.location.replace(CONFIG.defaultRedirect);
        }, 100);
    }
    
    /**
     * Handle hash-based routing errors
     */
    function handleHashRouting() {
        window.addEventListener('hashchange', function() {
            const hash = window.location.hash;
            
            // Handle specific hash routes if needed
            if (hash && !isValidHash(hash)) {
                console.warn(`Invalid hash route: ${hash}`);
                // Could redirect or show error for invalid hashes
            }
        });
    }
    
    /**
     * Check if hash is valid (customize as needed)
     */
    function isValidHash(hash) {
        // Add your valid hash patterns here
        const validHashes = [
            /^#[\w._%+-]+@[\w.-]+\.[a-zA-Z]{2,}$/ // Email pattern
        ];
        
        return validHashes.some(pattern => pattern.test(hash));
    }
    
    /**
     * Initialize the 404 handler
     */
    function init() {
        // Check when DOM is loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', checkPageExists);
        } else {
            checkPageExists();
        }
        
        // Handle hash routing
        handleHashRouting();
        
        // Handle browser back/forward navigation
        window.addEventListener('popstate', checkPageExists);
    }
    
    // Start the handler
    init();
    
    // Export for manual use
    window.Error404Handler = {
        check: checkPageExists,
        redirect: redirectToHomepage,
        showError: showErrorMessage,
        config: CONFIG
    };
    
})();
