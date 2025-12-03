/**
 * Example Configuration File
 * Copy this file to config.js and customize as needed
 */

const CONFIG = {
    // Search engine configuration
    search: {
        // Example 1: Google with AI Search (default)
        url: 'https://www.google.com/search',
        queryParam: 'q',
        params: {
            sca_esv: '33d7c6e47e76292a',
            udm: '50',
            ntc: '1',
            aep: '1'
        },
        
        // Example 2: DuckDuckGo (privacy-focused)
        // url: 'https://duckduckgo.com/',
        // queryParam: 'q',
        // params: {},
        
        // Example 3: Bing
        // url: 'https://www.bing.com/search',
        // queryParam: 'q',
        // params: {},
        
        // Example 4: Brave Search
        // url: 'https://search.brave.com/search',
        // queryParam: 'q',
        // params: {},
        
        // Example 5: Startpage (privacy-focused Google proxy)
        // url: 'https://www.startpage.com/sp/search',
        // queryParam: 'query',
        // params: {},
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

