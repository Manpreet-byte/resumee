// AI Word Suggestions
// Provides real-time writing assistance and word suggestions

class AIWordSuggestions {
    constructor() {
        this.apiKey = localStorage.getItem('openai_api_key') || '';
        this.enabled = localStorage.getItem('ai_suggestions_enabled') === 'true';
        this.suggestionCache = new Map();
        this.debounceTimer = null;
        this.currentField = null;
        
        // Action verbs and power words database
        this.powerWords = {
            leadership: ['Led', 'Directed', 'Managed', 'Coordinated', 'Supervised', 'Orchestrated', 'Spearheaded', 'Guided', 'Mentored', 'Coached'],
            achievement: ['Achieved', 'Accomplished', 'Attained', 'Delivered', 'Exceeded', 'Outperformed', 'Surpassed', 'Completed', 'Earned', 'Won'],
            improvement: ['Improved', 'Enhanced', 'Optimized', 'Streamlined', 'Refined', 'Upgraded', 'Transformed', 'Revitalized', 'Modernized', 'Boosted'],
            creation: ['Created', 'Developed', 'Designed', 'Built', 'Established', 'Launched', 'Implemented', 'Pioneered', 'Initiated', 'Introduced'],
            analysis: ['Analyzed', 'Evaluated', 'Assessed', 'Researched', 'Investigated', 'Examined', 'Studied', 'Reviewed', 'Measured', 'Tested'],
            collaboration: ['Collaborated', 'Partnered', 'Cooperated', 'Contributed', 'Facilitated', 'Liaised', 'Networked', 'United', 'Aligned', 'Engaged'],
            communication: ['Communicated', 'Presented', 'Articulated', 'Conveyed', 'Briefed', 'Reported', 'Published', 'Authored', 'Documented', 'Translated'],
            financial: ['Budgeted', 'Forecasted', 'Allocated', 'Reduced costs', 'Increased revenue', 'Maximized profits', 'Saved', 'Generated', 'Negotiated', 'Audited']
        };
        
        // Context-aware suggestions
        this.contextSuggestions = {
            'increased': ['by X%', 'revenue', 'efficiency', 'productivity', 'sales', 'customer satisfaction'],
            'reduced': ['costs by X%', 'time by X hours', 'errors by X%', 'waste', 'overhead'],
            'managed': ['team of X', 'budget of $X', 'project portfolio', 'cross-functional teams'],
            'developed': ['strategy for', 'solution that', 'system to', 'process for'],
            'led': ['team of X', 'initiative to', 'project that', 'cross-functional effort'],
            'implemented': ['new system', 'process improvement', 'solution that', 'strategy for']
        };
        
        this.init();
    }

    init() {
        if (typeof document !== 'undefined') {
            this.attachToFields();
        }
    }

    // Attach suggestion listeners to text fields
    attachToFields() {
        // Wait for DOM to be ready
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.attachToFields());
            return;
        }

        const fields = [
            '#summary',
            'input[name="experienceDescription"]',
            'textarea[name="experienceDescription"]',
            'input[name="projectDescription"]',
            'textarea[name="projectDescription"]'
        ];

        fields.forEach(selector => {
            document.querySelectorAll(selector).forEach(field => {
                this.attachSuggestionBox(field);
            });
        });

        // Use MutationObserver for dynamically added fields
        const observer = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === 1) {
                        fields.forEach(selector => {
                            if (node.matches && node.matches(selector)) {
                                this.attachSuggestionBox(node);
                            }
                            node.querySelectorAll && node.querySelectorAll(selector).forEach(field => {
                                this.attachSuggestionBox(field);
                            });
                        });
                    }
                });
            });
        });

        observer.observe(document.body, { childList: true, subtree: true });
    }

    // Attach suggestion box to a field
    attachSuggestionBox(field) {
        if (field.dataset.suggestionsAttached) return;
        field.dataset.suggestionsAttached = 'true';

        // Create suggestion container
        const container = document.createElement('div');
        container.className = 'ai-suggestions-container';
        container.style.display = 'none';
        
        field.parentNode.style.position = 'relative';
        field.parentNode.insertBefore(container, field.nextSibling);

        // Event listeners
        field.addEventListener('input', (e) => this.handleInput(e, container));
        field.addEventListener('focus', (e) => this.handleFocus(e, container));
        field.addEventListener('blur', (e) => {
            setTimeout(() => {
                container.style.display = 'none';
            }, 200);
        });
        
        // Keyboard navigation
        field.addEventListener('keydown', (e) => this.handleKeydown(e, container));
    }

    // Handle input events
    handleInput(event, container) {
        if (!this.enabled && !this.apiKey) {
            this.showBasicSuggestions(event.target, container);
            return;
        }

        clearTimeout(this.debounceTimer);
        this.debounceTimer = setTimeout(() => {
            this.getSuggestions(event.target, container);
        }, 500);
    }

    // Handle focus events
    handleFocus(event, container) {
        this.currentField = event.target;
        if (event.target.value.length > 0) {
            this.showBasicSuggestions(event.target, container);
        }
    }

    // Handle keyboard navigation
    handleKeydown(event, container) {
        const items = container.querySelectorAll('.suggestion-item');
        if (items.length === 0) return;

        const active = container.querySelector('.suggestion-item.active');
        let index = Array.from(items).indexOf(active);

        if (event.key === 'ArrowDown') {
            event.preventDefault();
            index = (index + 1) % items.length;
            this.setActiveSuggestion(items, index);
        } else if (event.key === 'ArrowUp') {
            event.preventDefault();
            index = index <= 0 ? items.length - 1 : index - 1;
            this.setActiveSuggestion(items, index);
        } else if (event.key === 'Enter' && active) {
            event.preventDefault();
            active.click();
        } else if (event.key === 'Escape') {
            container.style.display = 'none';
        }
    }

    // Set active suggestion
    setActiveSuggestion(items, index) {
        items.forEach(item => item.classList.remove('active'));
        items[index].classList.add('active');
        items[index].scrollIntoView({ block: 'nearest' });
    }

    // Show basic suggestions (no API)
    showBasicSuggestions(field, container) {
        const text = field.value.toLowerCase();
        const words = text.split(/\s+/);
        const lastWord = words[words.length - 1];

        let suggestions = [];

        // Context-based suggestions
        for (let [key, values] of Object.entries(this.contextSuggestions)) {
            if (text.includes(key)) {
                suggestions.push(...values.map(v => ({
                    text: v,
                    type: 'context',
                    description: `Complete with: ${v}`
                })));
            }
        }

        // Power words suggestions
        if (words.length <= 2) {
            const category = this.detectCategory(text);
            if (category && this.powerWords[category]) {
                suggestions.push(...this.powerWords[category].map(word => ({
                    text: word,
                    type: 'power',
                    description: `Strong action verb`
                })));
            }
        }

        // Metrics suggestions
        if (text.match(/\d+/) && !text.match(/%|\$|hours|members/)) {
            suggestions.push(
                { text: '%', type: 'metric', description: 'Add percentage' },
                { text: 'members', type: 'metric', description: 'Team size' },
                { text: 'hours', type: 'metric', description: 'Time saved' }
            );
        }

        if (suggestions.length > 0) {
            this.renderSuggestions(suggestions.slice(0, 6), container, field);
        }
    }

    // Detect category based on context
    detectCategory(text) {
        if (text.match(/team|group|staff|people/i)) return 'leadership';
        if (text.match(/created|built|made|developed/i)) return 'creation';
        if (text.match(/improved|better|enhanced/i)) return 'improvement';
        if (text.match(/achieved|accomplished|reached/i)) return 'achievement';
        if (text.match(/analyzed|studied|researched/i)) return 'analysis';
        if (text.match(/worked with|partnered/i)) return 'collaboration';
        return 'leadership'; // default
    }

    // Get AI-powered suggestions
    async getSuggestions(field, container) {
        if (!this.apiKey || !this.enabled) {
            this.showBasicSuggestions(field, container);
            return;
        }

        const text = field.value;
        if (text.length < 10) {
            this.showBasicSuggestions(field, container);
            return;
        }

        // Check cache
        const cacheKey = text.substring(0, 50);
        if (this.suggestionCache.has(cacheKey)) {
            this.renderSuggestions(this.suggestionCache.get(cacheKey), container, field);
            return;
        }

        try {
            const suggestions = await this.fetchAISuggestions(text, field.name);
            this.suggestionCache.set(cacheKey, suggestions);
            this.renderSuggestions(suggestions, container, field);
        } catch (error) {
            console.error('AI suggestions error:', error);
            this.showBasicSuggestions(field, container);
        }
    }

    // Fetch suggestions from OpenAI
    async fetchAISuggestions(text, fieldType) {
        const prompt = this.buildPrompt(text, fieldType);
        
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [{
                    role: 'system',
                    content: 'You are a professional resume writing assistant. Provide 3-5 brief, actionable suggestions to improve the text. Focus on: strong action verbs, quantifiable metrics, clear achievements, and ATS optimization.'
                }, {
                    role: 'user',
                    content: prompt
                }],
                max_tokens: 200,
                temperature: 0.7
            })
        });

        const data = await response.json();
        const content = data.choices[0].message.content;
        
        // Parse suggestions
        return this.parseSuggestions(content);
    }

    // Build prompt for AI
    buildPrompt(text, fieldType) {
        return `Improve this resume ${fieldType || 'text'}:\n\n"${text}"\n\nProvide 3-5 specific improvements as a numbered list. Each suggestion should be one sentence.`;
    }

    // Parse AI response into suggestions
    parseSuggestions(content) {
        const lines = content.split('\n').filter(line => line.trim());
        return lines.map(line => {
            const cleaned = line.replace(/^\d+\.\s*/, '').replace(/^[-*]\s*/, '');
            return {
                text: cleaned,
                type: 'ai',
                description: 'AI Suggestion'
            };
        }).slice(0, 5);
    }

    // Render suggestions in container
    renderSuggestions(suggestions, container, field) {
        if (suggestions.length === 0) {
            container.style.display = 'none';
            return;
        }

        container.innerHTML = `
            <div class="suggestions-header">
                <i class="fas fa-lightbulb"></i>
                <span>Suggestions</span>
            </div>
            ${suggestions.map((s, index) => `
                <div class="suggestion-item ${index === 0 ? 'active' : ''}" data-suggestion="${this.escapeHtml(s.text)}">
                    <div class="suggestion-icon">
                        <i class="fas fa-${this.getSuggestionIcon(s.type)}"></i>
                    </div>
                    <div class="suggestion-content">
                        <div class="suggestion-text">${this.escapeHtml(s.text)}</div>
                        <div class="suggestion-desc">${this.escapeHtml(s.description)}</div>
                    </div>
                </div>
            `).join('')}
        `;

        container.style.display = 'block';

        // Add click handlers
        container.querySelectorAll('.suggestion-item').forEach(item => {
            item.addEventListener('click', () => {
                this.applySuggestion(item.dataset.suggestion, field, container);
            });
        });
    }

    // Get icon for suggestion type
    getSuggestionIcon(type) {
        const icons = {
            'power': 'bolt',
            'context': 'lightbulb',
            'metric': 'chart-line',
            'ai': 'magic'
        };
        return icons[type] || 'lightbulb';
    }

    // Apply suggestion to field
    applySuggestion(suggestion, field, container) {
        const currentValue = field.value;
        const cursorPos = field.selectionStart;
        
        // Smart insertion
        if (suggestion.length < 20) {
            // Short suggestion - append or replace last word
            const words = currentValue.split(/\s+/);
            words[words.length - 1] = suggestion;
            field.value = words.join(' ');
        } else {
            // Long suggestion - show as replacement option
            if (confirm('Replace current text with this suggestion?')) {
                field.value = suggestion;
            }
        }

        field.focus();
        field.dispatchEvent(new Event('input', { bubbles: true }));
        container.style.display = 'none';
        
        showToast('Suggestion applied!', 'success');
    }

    // HTML escape
    escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    // Enable/disable suggestions
    setEnabled(enabled) {
        this.enabled = enabled;
        localStorage.setItem('ai_suggestions_enabled', enabled.toString());
    }

    // Update API key
    setApiKey(apiKey) {
        this.apiKey = apiKey;
        this.suggestionCache.clear();
    }
}

// Initialize AI suggestions
const aiSuggestions = new AIWordSuggestions();
