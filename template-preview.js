// Template Preview System
// Shows full preview of resume templates with sample data

class TemplatePreview {
    constructor() {
        this.sampleData = this.getSampleData();
        this.currentTemplate = null;
    }

    // Get sample resume data for preview
    getSampleData() {
        return {
            personalInfo: {
                fullName: 'Alex Johnson',
                email: 'alex.johnson@email.com',
                phone: '+1 (555) 123-4567',
                location: 'San Francisco, CA',
                linkedin: 'linkedin.com/in/alexjohnson',
                website: 'alexjohnson.dev'
            },
            summary: 'Results-driven professional with 5+ years of experience in project management and team leadership. Proven track record of delivering complex projects on time and under budget while maintaining high quality standards.',
            experience: [
                {
                    title: 'Senior Project Manager',
                    company: 'Tech Innovations Inc.',
                    startDate: 'Jan 2022',
                    endDate: 'Present',
                    description: '• Led cross-functional team of 12 members delivering 15+ projects\n• Increased project efficiency by 40% through process optimization\n• Managed $2M annual budget with 98% accuracy'
                },
                {
                    title: 'Project Coordinator',
                    company: 'Digital Solutions Ltd.',
                    startDate: 'Mar 2019',
                    endDate: 'Dec 2021',
                    description: '• Coordinated 8 concurrent projects across multiple departments\n• Implemented new project tracking system, reducing delays by 30%\n• Facilitated communication between stakeholders and development teams'
                }
            ],
            education: [
                {
                    degree: 'Master of Business Administration',
                    field: 'Project Management',
                    school: 'University of California, Berkeley',
                    date: '2019'
                },
                {
                    degree: 'Bachelor of Science',
                    field: 'Computer Science',
                    school: 'Stanford University',
                    date: '2017'
                }
            ],
            skills: [
                { name: 'Project Management', level: 'Expert' },
                { name: 'Agile/Scrum', level: 'Advanced' },
                { name: 'Team Leadership', level: 'Expert' },
                { name: 'Budget Planning', level: 'Advanced' },
                { name: 'Risk Management', level: 'Advanced' },
                { name: 'Data Analysis', level: 'Intermediate' },
                { name: 'Strategic Planning', level: 'Advanced' },
                { name: 'Stakeholder Management', level: 'Expert' }
            ],
            projects: [
                {
                    name: 'Enterprise CRM Implementation',
                    description: 'Led implementation of company-wide CRM system, serving 500+ users and improving customer satisfaction by 35%',
                    url: ''
                },
                {
                    name: 'Process Automation Initiative',
                    description: 'Designed and deployed automation workflows that reduced manual tasks by 60%, saving 1000+ hours annually',
                    url: ''
                }
            ]
        };
    }

    // Show template preview modal
    async showPreview(templateId) {
        this.currentTemplate = await templateAPI.getTemplate(templateId);
        
        if (!this.currentTemplate) {
            showToast('Template not found', 'error');
            return;
        }

        const modal = this.createPreviewModal();
        document.body.appendChild(modal);
        
        // Animate modal in
        setTimeout(() => modal.classList.add('show'), 10);
        
        // Generate preview
        this.renderPreview(templateId);
    }

    // Create preview modal
    createPreviewModal() {
        const modal = document.createElement('div');
        modal.className = 'template-preview-modal';
        modal.id = 'templatePreviewModal';
        modal.innerHTML = `
            <div class="template-preview-overlay" onclick="closeTemplatePreview()"></div>
            <div class="template-preview-container">
                <div class="template-preview-header">
                    <div>
                        <h2>${this.currentTemplate.name} Template</h2>
                        <p class="template-meta">
                            <span class="template-category">${this.currentTemplate.category}</span>
                            <span class="template-popularity">
                                <i class="fas fa-star"></i> ${this.currentTemplate.popularity}% Popular
                            </span>
                        </p>
                    </div>
                    <button class="btn-close" onclick="closeTemplatePreview()">
                        <i class="fas fa-times"></i>
                    </button>
                </div>
                
                <div class="template-preview-body">
                    <div class="template-preview-sidebar">
                        <div class="template-info-card">
                            <h3>Template Features</h3>
                            <ul class="template-features-list">
                                ${this.currentTemplate.features.map(f => 
                                    `<li><i class="fas fa-check"></i> ${f}</li>`
                                ).join('')}
                            </ul>
                        </div>
                        
                        <div class="template-info-card">
                            <h3>Description</h3>
                            <p>${this.currentTemplate.description}</p>
                        </div>
                        
                        <div class="template-info-card">
                            <h3>Best For</h3>
                            <div class="template-tags">
                                ${this.getRecommendations(this.currentTemplate.id).map(rec => 
                                    `<span class="tag">${rec}</span>`
                                ).join('')}
                            </div>
                        </div>
                        
                        <div class="template-actions">
                            <button class="btn btn-primary btn-block" onclick="useTemplateFromPreview('${this.currentTemplate.id}')">
                                <i class="fas fa-check"></i> Use This Template
                            </button>
                            <button class="btn btn-outline btn-block" onclick="downloadTemplatePreview()">
                                <i class="fas fa-download"></i> Download Sample
                            </button>
                        </div>
                    </div>
                    
                    <div class="template-preview-content">
                        <div class="preview-zoom-controls">
                            <button onclick="zoomPreview(-10)" title="Zoom Out">
                                <i class="fas fa-search-minus"></i>
                            </button>
                            <span id="previewZoomLevel">100%</span>
                            <button onclick="zoomPreview(10)" title="Zoom In">
                                <i class="fas fa-search-plus"></i>
                            </button>
                        </div>
                        <div class="preview-wrapper">
                            <div id="templatePreviewRender" class="resume-preview resume-${this.currentTemplate.id}">
                                <!-- Preview will be rendered here -->
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
        return modal;
    }

    // Get template recommendations
    getRecommendations(templateId) {
        const recommendations = {
            'modern': ['Tech Startups', 'Marketing', 'Sales', 'Creatives'],
            'professional': ['Finance', 'Legal', 'Consulting', 'Corporate'],
            'creative': ['Design', 'Photography', 'Art', 'Media'],
            'minimal': ['Any Industry', 'First-Time Job Seekers', 'Clean Look'],
            'tech': ['Software Development', 'IT', 'Engineering', 'Data Science'],
            'executive': ['C-Level', 'Directors', 'VPs', 'Senior Management'],
            'academic': ['Research', 'Teaching', 'PhD', 'Publications'],
            'startup': ['Entrepreneurs', 'Product Management', 'Growth Hacking']
        };
        return recommendations[templateId] || ['General Purpose'];
    }

    // Render the preview
    renderPreview(templateId) {
        const previewEl = document.getElementById('templatePreviewRender');
        if (!previewEl) return;
        
        const data = { ...this.sampleData, template: templateId };
        previewEl.innerHTML = generateResumeHTML(data);
    }

    // Download preview as PDF
    downloadPreview() {
        const previewEl = document.getElementById('templatePreviewRender');
        if (!previewEl) return;
        
        const printWindow = window.open('', '_blank');
        const data = { ...this.sampleData, template: this.currentTemplate.id };
        
        printWindow.document.write(`
            <!DOCTYPE html>
            <html>
            <head>
                <title>${this.currentTemplate.name} Template - Sample</title>
                <link rel="stylesheet" href="styles.css">
                <style>
                    body { margin: 0; padding: 20px; }
                    @media print {
                        body { padding: 0; }
                    }
                </style>
            </head>
            <body>
                <div class="resume-preview resume-${this.currentTemplate.id}">
                    ${generateResumeHTML(data)}
                </div>
                <script>
                    window.onload = () => {
                        setTimeout(() => {
                            window.print();
                            window.close();
                        }, 250);
                    };
                </script>
            </body>
            </html>
        `);
        printWindow.document.close();
    }
}

// Global preview instance
const templatePreview = new TemplatePreview();
let previewZoom = 100;

// Global functions for template preview
function closeTemplatePreview() {
    const modal = document.getElementById('templatePreviewModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.remove(), 300);
    }
}

function useTemplateFromPreview(templateId) {
    selectTemplate(templateId);
    closeTemplatePreview();
    navigateTo('builder');
    showToast(`${templateId.charAt(0).toUpperCase() + templateId.slice(1)} template selected!`, 'success');
}

function downloadTemplatePreview() {
    templatePreview.downloadPreview();
}

function zoomPreview(delta) {
    previewZoom = Math.max(50, Math.min(150, previewZoom + delta));
    const previewEl = document.getElementById('templatePreviewRender');
    if (previewEl) {
        previewEl.style.transform = `scale(${previewZoom / 100})`;
        previewEl.style.transformOrigin = 'top center';
    }
    document.getElementById('previewZoomLevel').textContent = `${previewZoom}%`;
}

// Load templates dynamically
async function loadTemplatesPage() {
    const container = document.querySelector('.templates-grid');
    if (!container) return;
    
    try {
        const templates = await templateAPI.fetchTemplates();
        
        container.innerHTML = templates.map(template => `
            <div class="template-card animate-fade-in" data-template="${template.id}">
                <div class="template-preview-thumb" onclick="templatePreview.showPreview('${template.id}')">
                    <img src="${template.thumbnail}" alt="${template.name} template">
                    <div class="template-overlay">
                        <i class="fas fa-eye"></i>
                        <span>Preview</span>
                    </div>
                </div>
                <div class="template-card-body">
                    <div class="template-header">
                        <h3>${template.name}</h3>
                        <span class="template-badge">${template.category}</span>
                    </div>
                    <p>${template.description}</p>
                    <div class="template-features">
                        ${template.features.slice(0, 3).map(f => 
                            `<span class="feature-tag"><i class="fas fa-check"></i> ${f}</span>`
                        ).join('')}
                    </div>
                    <div class="template-footer">
                        <div class="template-popularity">
                            <i class="fas fa-star"></i>
                            <span>${template.popularity}%</span>
                        </div>
                        <div class="template-actions-small">
                            <button class="btn btn-sm btn-outline" onclick="templatePreview.showPreview('${template.id}')">
                                <i class="fas fa-eye"></i> Preview
                            </button>
                            <button class="btn btn-sm btn-primary" onclick="selectTemplate('${template.id}')">
                                <i class="fas fa-check"></i> Use
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `).join('');
        
    } catch (error) {
        console.error('Error loading templates:', error);
        showToast('Failed to load templates', 'error');
    }
}

// Auto-load templates when page is shown
const originalNavigateTo = navigateTo;
navigateTo = function(pageName) {
    originalNavigateTo(pageName);
    if (pageName === 'templates') {
        loadTemplatesPage();
    }
};
