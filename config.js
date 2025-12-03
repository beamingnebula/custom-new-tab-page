/**
 * Configuration file for Custom New Tab Page
 * Modify these settings to customize your search engine and behavior
 */

const CONFIG = {
    // Search engine configuration
    search: {
        // Base URL for search (without query parameter)
        // Examples:
        // Google: 'https://www.google.com/search'
        // DuckDuckGo: 'https://duckduckgo.com/'
        // Bing: 'https://www.bing.com/search'
        // Brave: 'https://search.brave.com/search'
        url: 'https://www.google.com/search',
        
        // Query parameter name (usually 'q' for most search engines)
        queryParam: 'q',
        
        // Additional search parameters (optional)
        // Google AI search parameters:
        params: {
            sca_esv: '33d7c6e47e76292a',
            udm: '50',
            ntc: '1',
            aep: '1'
        },
        
        // For DuckDuckGo, use: params: {}
        // For Bing, use: params: {}
    },
    
    // UI Configuration
    ui: {
        // Background image path (relative to index.html)
        backgroundImage: './assam1.jpg',
        
        // Favicon path (relative to index.html)
        favicon: './icon.png',
        
        // Search box placeholder text
        placeholder: 'Search...',
        
        // Search icon (emoji or text)
        searchIcon: '🔍',
    },
    
    // Behavior settings
    behavior: {
        // Enable smart URL detection (automatically navigate to URLs)
        enableUrlDetection: true,
        
        // Auto-focus search input on page load
        autoFocus: true,
    }
};

// Export for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
}

