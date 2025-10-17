// Template API Service
// Fetches resume templates from external sources or mock API

class TemplateAPI {
    constructor() {
        this.templates = [];
        this.cache = this.loadCache();
        this.apiEndpoint = 'https://api.jsonbin.io/v3/b'; // Can be replaced with your API
        this.mockMode = true; // Set to false when using real API
    }

    // Load templates from cache
    loadCache() {
        const cached = localStorage.getItem('templateCache');
        if (cached) {
            try {
                return JSON.parse(cached);
            } catch (e) {
                return null;
            }
        }
        return null;
    }

    // Save templates to cache
    saveCache(templates) {
        localStorage.setItem('templateCache', JSON.stringify({
            templates: templates,
            timestamp: Date.now()
        }));
    }

    // Check if cache is valid (24 hours)
    isCacheValid() {
        if (!this.cache) return false;
        const dayInMs = 24 * 60 * 60 * 1000;
        return (Date.now() - this.cache.timestamp) < dayInMs;
    }

    // Fetch templates from API or use mock data
    async fetchTemplates() {
        // Return from cache if valid
        if (this.isCacheValid()) {
            console.log('Using cached templates');
            return this.cache.templates;
        }

        if (this.mockMode) {
            // Mock API data - extensive template collection
            const mockTemplates = this.getMockTemplates();
            this.saveCache(mockTemplates);
            return mockTemplates;
        }

        try {
            // Real API call (replace with your endpoint)
            const response = await fetch(`${this.apiEndpoint}/templates`, {
                method: 'GET',
                headers: {
                    'Content-Type': 'application/json'
                }
            });

            if (!response.ok) throw new Error('API request failed');
            
            const data = await response.json();
            this.saveCache(data.templates);
            return data.templates;
        } catch (error) {
            console.error('Error fetching templates:', error);
            // Fallback to mock data
            const mockTemplates = this.getMockTemplates();
            this.saveCache(mockTemplates);
            return mockTemplates;
        }
    }

    // Mock templates data
    getMockTemplates() {
        return [
            {
                id: 'modern',
                name: 'Modern',
                category: 'Professional',
                description: 'Clean and contemporary design with colorful accents',
                features: ['ATS-Friendly', 'Color Customizable', 'Two-Page'],
                thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgZmlsbD0iI2Y4ZjlmYSIvPjxyZWN0IHg9IjEwIiB5PSIxMCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSI0MCIgZmlsbD0iIzY2N2VlYSIgcng9IjUiLz48cmVjdCB4PSIxMCIgeT0iNjAiIHdpZHRoPSIxMjAiIGhlaWdodD0iMTAiIGZpbGw9IiNkMWQ1ZGIiIHJ4PSIzIi8+PHJlY3QgeD0iMTAiIHk9IjgwIiB3aWR0aD0iOTAiIGhlaWdodD0iMTAiIGZpbGw9IiNkMWQ1ZGIiIHJ4PSIzIi8+PHJlY3QgeD0iMTAiIHk9IjExMCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSIxNSIgZmlsbD0iIzExMTgyNyIgcng9IjMiLz48cmVjdCB4PSIxMCIgeT0iMTM1IiB3aWR0aD0iMTgwIiBoZWlnaHQ9IjgiIGZpbGw9IiNkMWQ1ZGIiIHJ4PSIzIi8+PHJlY3QgeD0iMTAiIHk9IjE1MCIgd2lkdGg9IjE1MCIgaGVpZ2h0PSI4IiBmaWxsPSIjZDFkNWRiIiByeD0iMyIvPjxyZWN0IHg9IjEwIiB5PSIxNjUiIHdpZHRoPSIxNjAiIGhlaWdodD0iOCIgZmlsbD0iI2QxZDVkYiIgcng9IjMiLz48L3N2Zz4=',
                popularity: 95,
                color: '#667eea',
                styles: {
                    fontFamily: "'Inter', sans-serif",
                    accentColor: '#667eea',
                    layout: 'single-column'
                }
            },
            {
                id: 'professional',
                name: 'Professional',
                category: 'Business',
                description: 'Classic business style with serif fonts',
                features: ['Corporate', 'Traditional', 'Executive'],
                thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgZmlsbD0iI2ZmZmZmZiIvPjxyZWN0IHg9IjEwIiB5PSIxMCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSIzNSIgZmlsbD0iIzJkMzc0OCIgcng9IjIiLz48cmVjdCB4PSIxMCIgeT0iNTUiIHdpZHRoPSIxMzAiIGhlaWdodD0iOCIgZmlsbD0iI2UyZThmMCIgcng9IjIiLz48cmVjdCB4PSIxMCIgeT0iMTAwIiB3aWR0aD0iMTgwIiBoZWlnaHQ9IjEyIiBmaWxsPSIjMmQzNzQ4IiByeD0iMiIvPjxyZWN0IHg9IjEwIiB5PSIxMjAiIHdpZHRoPSIxODAiIGhlaWdodD0iNiIgZmlsbD0iI2UyZThmMCIgcng9IjIiLz48cmVjdCB4PSIxMCIgeT0iMTM1IiB3aWR0aD0iMTUwIiBoZWlnaHQ9IjYiIGZpbGw9IiNlMmU4ZjAiIHJ4PSIyIi8+PHJlY3QgeD0iMTAiIHk9IjE1MCIgd2lkdGg9IjE2MCIgaGVpZ2h0PSI2IiBmaWxsPSIjZTJlOGYwIiByeD0iMiIvPjwvc3ZnPg==',
                popularity: 88,
                color: '#2d3748',
                styles: {
                    fontFamily: "'Georgia', serif",
                    accentColor: '#2d3748',
                    layout: 'single-column'
                }
            },
            {
                id: 'creative',
                name: 'Creative',
                category: 'Design',
                description: 'Bold two-column layout with sidebar',
                features: ['Eye-Catching', 'Portfolio-Ready', 'Unique'],
                thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgZmlsbD0iI2Y4ZjlmYSIvPjxyZWN0IHdpZHRoPSI3MCIgaGVpZ2h0PSIyNjAiIGZpbGw9IiM3NjRiYTIiLz48Y2lyY2xlIGN4PSIzNSIgY3k9IjM1IiByPSIyMCIgZmlsbD0iI2ZmZmZmZiIvPjxyZWN0IHg9IjEwIiB5PSI3MCIgd2lkdGg9IjUwIiBoZWlnaHQ9IjgiIGZpbGw9IiNmZmZmZmYiIHJ4PSIyIi8+PHJlY3QgeD0iMTAiIHk9Ijg1IiB3aWR0aD0iNTAiIGhlaWdodD0iOCIgZmlsbD0iI2ZmZmZmZiIgcng9IjIiLz48cmVjdCB4PSI4NSIgeT0iMjAiIHdpZHRoPSIxMDAiIGhlaWdodD0iMTUiIGZpbGw9IiM3NjRiYTIiIHJ4PSIzIi8+PHJlY3QgeD0iODUiIHk9IjUwIiB3aWR0aD0iMTAwIiBoZWlnaHQ9IjgiIGZpbGw9IiNkMWQ1ZGIiIHJ4PSIyIi8+PHJlY3QgeD0iODUiIHk9IjY1IiB3aWR0aD0iODAiIGhlaWdodD0iOCIgZmlsbD0iI2QxZDVkYiIgcng9IjIiLz48L3N2Zz4=',
                popularity: 82,
                color: '#764ba2',
                styles: {
                    fontFamily: "'Poppins', sans-serif",
                    accentColor: '#764ba2',
                    layout: 'two-column'
                }
            },
            {
                id: 'minimal',
                name: 'Minimal',
                category: 'Simple',
                description: 'Simple and elegant design',
                features: ['Clean', 'Spacious', 'Easy-to-Read'],
                thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgZmlsbD0iI2ZmZmZmZiIvPjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjEwMCIgaGVpZ2h0PSIxMiIgZmlsbD0iIzExMTgyNyIgcng9IjIiLz48cmVjdCB4PSIyMCIgeT0iNDAiIHdpZHRoPSI4MCIgaGVpZ2h0PSI2IiBmaWxsPSIjNmI3MjgwIiByeD0iMiIvPjxyZWN0IHg9IjIwIiB5PSI4MCIgd2lkdGg9IjE2MCIgaGVpZ2h0PSIyIiBmaWxsPSIjZTVlN2ViIi8+PHJlY3QgeD0iMjAiIHk9IjEwMCIgd2lkdGg9IjYwIiBoZWlnaHQ9IjgiIGZpbGw9IiMxMTE4MjciIHJ4PSIyIi8+PHJlY3QgeD0iMjAiIHk9IjEyMCIgd2lkdGg9IjE2MCIgaGVpZ2h0PSI2IiBmaWxsPSIjNmI3MjgwIiByeD0iMiIvPjxyZWN0IHg9IjIwIiB5PSIxMzUiIHdpZHRoPSIxNDAiIGhlaWdodD0iNiIgZmlsbD0iIzZiNzI4MCIgcng9IjIiLz48L3N2Zz4=',
                popularity: 79,
                color: '#111827',
                styles: {
                    fontFamily: "'Helvetica', sans-serif",
                    accentColor: '#111827',
                    layout: 'single-column'
                }
            },
            {
                id: 'tech',
                name: 'Tech Pro',
                category: 'Technology',
                description: 'Perfect for developers and tech professionals',
                features: ['Code-Friendly', 'GitHub-Ready', 'Technical'],
                thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgZmlsbD0iIzBkMTExNyIvPjxyZWN0IHg9IjEwIiB5PSIxMCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSIzMCIgZmlsbD0iIzEwYjk4MSIgcng9IjMiLz48cmVjdCB4PSIxMCIgeT0iNTAiIHdpZHRoPSIxMDAiIGhlaWdodD0iOCIgZmlsbD0iIzljYTNhZiIgcng9IjIiLz48cmVjdCB4PSIxMCIgeT0iNjUiIHdpZHRoPSI4MCIgaGVpZ2h0PSI4IiBmaWxsPSIjOWNhM2FmIiByeD0iMiIvPjxyZWN0IHg9IjEwIiB5PSI5NSIgd2lkdGg9IjE4MCIgaGVpZ2h0PSIxMCIgZmlsbD0iIzEwYjk4MSIgcng9IjIiLz48cmVjdCB4PSIxMCIgeT0iMTE1IiB3aWR0aD0iMTgwIiBoZWlnaHQ9IjYiIGZpbGw9IiM5Y2EzYWYiIHJ4PSIyIi8+PHJlY3QgeD0iMTAiIHk9IjEzMCIgd2lkdGg9IjE1MCIgaGVpZ2h0PSI2IiBmaWxsPSIjOWNhM2FmIiByeD0iMiIvPjwvc3ZnPg==',
                popularity: 91,
                color: '#10b981',
                styles: {
                    fontFamily: "'Fira Code', monospace",
                    accentColor: '#10b981',
                    layout: 'single-column'
                }
            },
            {
                id: 'executive',
                name: 'Executive',
                category: 'Leadership',
                description: 'Premium design for senior positions',
                features: ['Premium', 'Leadership', 'Authoritative'],
                thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgZmlsbD0iI2ZmZmZmZiIvPjxyZWN0IHg9IjEwIiB5PSIxMCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSI1MCIgZmlsbD0iIzFhMjAyYyIgcng9IjUiLz48cmVjdCB4PSIyMCIgeT0iMjAiIHdpZHRoPSI2MCIgaGVpZ2h0PSIzMCIgZmlsbD0iI2NmOGEyZCIgcng9IjMiLz48cmVjdCB4PSI5MCIgeT0iMjUiIHdpZHRoPSI5MCIgaGVpZ2h0PSIxMCIgZmlsbD0iI2ZmZmZmZiIgcng9IjIiLz48cmVjdCB4PSI5MCIgeT0iNDAiIHdpZHRoPSI3MCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmZmZmIiByeD0iMiIvPjxyZWN0IHg9IjEwIiB5PSI4MCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSIyIiBmaWxsPSIjY2Y4YTJkIi8+PHJlY3QgeD0iMTAiIHk9IjEwMCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSI4IiBmaWxsPSIjNGE1NTY4IiByeD0iMiIvPjwvc3ZnPg==',
                popularity: 75,
                color: '#cf8a2d',
                styles: {
                    fontFamily: "'Merriweather', serif",
                    accentColor: '#cf8a2d',
                    layout: 'single-column'
                }
            },
            {
                id: 'academic',
                name: 'Academic',
                category: 'Education',
                description: 'Ideal for researchers and educators',
                features: ['Publication-Ready', 'CV-Style', 'Detailed'],
                thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgZmlsbD0iI2ZmZmZmZiIvPjxyZWN0IHg9IjIwIiB5PSIyMCIgd2lkdGg9IjE2MCIgaGVpZ2h0PSIyMCIgZmlsbD0iIzAwNTZiMyIgcng9IjIiLz48cmVjdCB4PSIyMCIgeT0iNTAiIHdpZHRoPSIxMjAiIGhlaWdodD0iOCIgZmlsbD0iIzY2NzI4MCIgcng9IjIiLz48cmVjdCB4PSIyMCIgeT0iOTAiIHdpZHRoPSIxNjAiIGhlaWdodD0iMTAiIGZpbGw9IiMwMDU2YjMiIHJ4PSIyIi8+PHJlY3QgeD0iMjAiIHk9IjExMCIgd2lkdGg9IjE2MCIgaGVpZ2h0PSI2IiBmaWxsPSIjNjY3MjgwIiByeD0iMiIvPjxyZWN0IHg9IjIwIiB5PSIxMjUiIHdpZHRoPSIxNDAiIGhlaWdodD0iNiIgZmlsbD0iIzY2NzI4MCIgcng9IjIiLz48cmVjdCB4PSIyMCIgeT0iMTQwIiB3aWR0aD0iMTUwIiBoZWlnaHQ9IjYiIGZpbGw9IiM2NjcyODAiIHJ4PSIyIi8+PC9zdmc+',
                popularity: 68,
                color: '#0056b3',
                styles: {
                    fontFamily: "'Times New Roman', serif",
                    accentColor: '#0056b3',
                    layout: 'single-column'
                }
            },
            {
                id: 'startup',
                name: 'Startup',
                category: 'Modern',
                description: 'Dynamic design for innovative companies',
                features: ['Energetic', 'Bold', 'Innovative'],
                thumbnail: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48bGluZWFyR3JhZGllbnQgaWQ9ImdyYWQiIHgxPSIwJSIgeTE9IjAlIiB4Mj0iMTAwJSIgeTI9IjEwMCUiPjxzdG9wIG9mZnNldD0iMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNmZjAwNjY7c3RvcC1vcGFjaXR5OjEiLz48c3RvcCBvZmZzZXQ9IjEwMCUiIHN0eWxlPSJzdG9wLWNvbG9yOiNmZjZiMDA7c3RvcC1vcGFjaXR5OjEiLz48L2xpbmVhckdyYWRpZW50PjwvZGVmcz48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjI2MCIgZmlsbD0iI2Y4ZjlmYSIvPjxyZWN0IHg9IjEwIiB5PSIxMCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSI0MCIgZmlsbD0idXJsKCNncmFkKSIgcng9IjUiLz48cmVjdCB4PSIxMCIgeT0iNjAiIHdpZHRoPSIxMjAiIGhlaWdodD0iMTAiIGZpbGw9IiNkMWQ1ZGIiIHJ4PSIzIi8+PHJlY3QgeD0iMTAiIHk9IjEwMCIgd2lkdGg9IjE4MCIgaGVpZ2h0PSIxMiIgZmlsbD0iI2ZmMDA2NiIgcng9IjMiLz48L3N2Zz4=',
                popularity: 86,
                color: '#ff0066',
                styles: {
                    fontFamily: "'Montserrat', sans-serif",
                    accentColor: '#ff0066',
                    layout: 'single-column'
                }
            }
        ];
    }

    // Get template by ID
    async getTemplate(templateId) {
        const templates = await this.fetchTemplates();
        return templates.find(t => t.id === templateId);
    }

    // Search templates by category or name
    async searchTemplates(query) {
        const templates = await this.fetchTemplates();
        const lowerQuery = query.toLowerCase();
        return templates.filter(t => 
            t.name.toLowerCase().includes(lowerQuery) ||
            t.category.toLowerCase().includes(lowerQuery) ||
            t.description.toLowerCase().includes(lowerQuery)
        );
    }

    // Get templates by category
    async getTemplatesByCategory(category) {
        const templates = await this.fetchTemplates();
        return templates.filter(t => t.category === category);
    }

    // Get popular templates
    async getPopularTemplates(limit = 4) {
        const templates = await this.fetchTemplates();
        return templates
            .sort((a, b) => b.popularity - a.popularity)
            .slice(0, limit);
    }

    // Clear cache
    clearCache() {
        localStorage.removeItem('templateCache');
        this.cache = null;
    }
}

// Initialize template API
const templateAPI = new TemplateAPI();
