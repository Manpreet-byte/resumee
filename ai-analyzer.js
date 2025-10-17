// AI-Powered Resume Analyzer
// This module integrates with OpenAI API for advanced resume analysis

// AI Configuration
let aiConfig = {
    apiKey: localStorage.getItem('openai_api_key') || '',
    enabled: localStorage.getItem('ai_enabled') === 'true',
    model: localStorage.getItem('ai_model') || 'gpt-3.5-turbo'
};

// Initialize AI settings on page load
document.addEventListener('DOMContentLoaded', function() {
    loadAISettings();
    updateStorageInfo();
});

// Load AI Settings
function loadAISettings() {
    const apiKeyInput = document.getElementById('apiKeyInput');
    const enableAI = document.getElementById('enableAI');
    const aiModel = document.getElementById('aiModel');
    const apiStatus = document.getElementById('apiStatus');
    
    if (apiKeyInput) {
        apiKeyInput.value = aiConfig.apiKey ? '••••••••••••••••' : '';
    }
    
    if (enableAI) {
        enableAI.checked = aiConfig.enabled;
    }
    
    if (aiModel) {
        aiModel.value = aiConfig.model;
    }
    
    updateAPIStatus();
}

// Save API Key
function saveApiKey() {
    const apiKeyInput = document.getElementById('apiKeyInput');
    const apiKey = apiKeyInput.value.trim();
    
    if (!apiKey || apiKey === '••••••••••••••••') {
        showToast('Please enter a valid API key', 'error');
        return;
    }
    
    if (!apiKey.startsWith('sk-')) {
        showToast('Invalid API key format. Should start with "sk-"', 'error');
        return;
    }
    
    aiConfig.apiKey = apiKey;
    localStorage.setItem('openai_api_key', apiKey);
    
    // Test the API key
    testAPIKey(apiKey);
}

// Test API Key
async function testAPIKey(apiKey) {
    try {
        showToast('Testing API key...', 'info');
        
        const response = await fetch('https://api.openai.com/v1/models', {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${apiKey}`
            }
        });
        
        if (response.ok) {
            showToast('API key validated successfully!', 'success');
            updateAPIStatus();
        } else {
            showToast('Invalid API key. Please check and try again.', 'error');
            aiConfig.apiKey = '';
            localStorage.removeItem('openai_api_key');
            updateAPIStatus();
        }
    } catch (error) {
        showToast('Error validating API key: ' + error.message, 'error');
    }
}

// Toggle AI
function toggleAI() {
    const enableAI = document.getElementById('enableAI');
    aiConfig.enabled = enableAI.checked;
    localStorage.setItem('ai_enabled', aiConfig.enabled);
    
    if (aiConfig.enabled && !aiConfig.apiKey) {
        showToast('Please add your OpenAI API key first', 'warning');
        enableAI.checked = false;
        aiConfig.enabled = false;
    }
    
    updateAPIStatus();
}

// Update API Status
function updateAPIStatus() {
    const apiStatus = document.getElementById('apiStatus');
    const apiStatusText = document.getElementById('apiStatusText');
    const aiAnalyzeBtn = document.getElementById('aiAnalyzeBtn');
    
    if (!apiStatus) return;
    
    if (aiConfig.apiKey && aiConfig.enabled) {
        apiStatus.className = 'api-status active';
        apiStatusText.textContent = 'AI Analysis Enabled ✓';
        if (aiAnalyzeBtn) aiAnalyzeBtn.style.display = 'inline-flex';
    } else if (aiConfig.apiKey) {
        apiStatus.className = 'api-status inactive';
        apiStatusText.textContent = 'AI Configured (Disabled)';
        if (aiAnalyzeBtn) aiAnalyzeBtn.style.display = 'inline-flex';
    } else {
        apiStatus.className = 'api-status inactive';
        apiStatusText.textContent = 'No API key configured';
        if (aiAnalyzeBtn) aiAnalyzeBtn.style.display = 'none';
    }
}

// AI Analysis Function
async function analyzeWithAI() {
    if (!aiConfig.apiKey) {
        showToast('Please configure your OpenAI API key in Settings', 'warning');
        navigateTo('settings');
        return;
    }
    
    const data = getFormData();
    
    if (!data.personalInfo.fullName) {
        showToast('Please fill in your name before analyzing', 'error');
        return;
    }
    
    // Show AI modal with loading
    const modal = document.getElementById('aiAnalysisModal');
    const loadingSpinner = document.getElementById('aiLoadingSpinner');
    const resultsContainer = document.getElementById('aiAnalysisResults');
    
    loadingSpinner.style.display = 'block';
    resultsContainer.innerHTML = '';
    resultsContainer.appendChild(loadingSpinner);
    modal.classList.add('active');
    
    try {
        // Prepare resume text for AI
        const resumeText = prepareResumeForAI(data);
        
        // Call OpenAI API
        const analysis = await callOpenAIAPI(resumeText);
        
        // Display results
        displayAIAnalysis(analysis, data);
        
        // Save analysis to resume
        saveAIAnalysis(data.id, analysis);
        
    } catch (error) {
        loadingSpinner.style.display = 'none';
        resultsContainer.innerHTML = `
            <div class="alert" style="background: #fee2e2; border-left: 4px solid var(--danger-color);">
                <i class="fas fa-exclamation-circle"></i>
                <div>
                    <strong>Analysis Failed</strong>
                    <p>${error.message}</p>
                    <small>Please check your API key and internet connection.</small>
                </div>
            </div>
        `;
        showToast('AI Analysis failed: ' + error.message, 'error');
    }
}

// Prepare Resume for AI Analysis
function prepareResumeForAI(data) {
    const { personalInfo, summary, experience, education, skills, projects } = data;
    
    let text = `RESUME ANALYSIS REQUEST\n\n`;
    text += `Name: ${personalInfo.fullName}\n`;
    text += `Email: ${personalInfo.email}\n`;
    if (personalInfo.phone) text += `Phone: ${personalInfo.phone}\n`;
    if (personalInfo.location) text += `Location: ${personalInfo.location}\n`;
    text += `\n`;
    
    if (summary) {
        text += `PROFESSIONAL SUMMARY:\n${summary}\n\n`;
    }
    
    if (experience.length > 0) {
        text += `WORK EXPERIENCE:\n`;
        experience.forEach((exp, idx) => {
            if (exp.title || exp.company) {
                text += `${idx + 1}. ${exp.title || 'Position'} at ${exp.company || 'Company'}\n`;
                text += `   ${exp.startDate || 'Start'} - ${exp.endDate || 'End'}\n`;
                if (exp.description) text += `   ${exp.description}\n`;
                text += `\n`;
            }
        });
    }
    
    if (education.length > 0) {
        text += `EDUCATION:\n`;
        education.forEach((edu, idx) => {
            if (edu.degree || edu.school) {
                text += `${idx + 1}. ${edu.degree || 'Degree'} ${edu.field ? `in ${edu.field}` : ''}\n`;
                text += `   ${edu.school || 'School'} ${edu.date ? `(${edu.date})` : ''}\n\n`;
            }
        });
    }
    
    if (skills.length > 0) {
        text += `SKILLS:\n`;
        skills.forEach(skill => {
            if (skill.name) {
                text += `- ${skill.name} (${skill.level})\n`;
            }
        });
        text += `\n`;
    }
    
    if (projects.length > 0) {
        text += `PROJECTS:\n`;
        projects.forEach((proj, idx) => {
            if (proj.name) {
                text += `${idx + 1}. ${proj.name}\n`;
                if (proj.description) text += `   ${proj.description}\n`;
                text += `\n`;
            }
        });
    }
    
    return text;
}

// Call OpenAI API
async function callOpenAIAPI(resumeText) {
    const modelToUse = document.getElementById('aiModel')?.value || aiConfig.model;
    
    const systemPrompt = `You are an expert resume reviewer and career counselor with 15+ years of experience. 
Analyze resumes thoroughly and provide actionable, specific feedback. Focus on:
1. Content quality and impact
2. ATS (Applicant Tracking System) optimization
3. Industry-specific best practices
4. Quantifiable achievements and metrics
5. Keyword optimization
6. Overall presentation and structure`;

    const userPrompt = `Analyze this resume and provide detailed feedback in the following JSON format:

{
  "overall_score": <number 0-100>,
  "grade": "<letter grade A-F>",
  "summary": "<brief overall assessment>",
  "strengths": ["<strength 1>", "<strength 2>", ...],
  "weaknesses": ["<weakness 1>", "<weakness 2>", ...],
  "improvements": [
    {"section": "<section name>", "issue": "<specific issue>", "suggestion": "<actionable suggestion>", "priority": "<high|medium|low>"}
  ],
  "keywords_to_add": ["<keyword 1>", "<keyword 2>", ...],
  "ats_score": <number 0-100>,
  "industry_fit": "<assessment of industry alignment>",
  "detailed_feedback": {
    "summary": "<feedback on professional summary>",
    "experience": "<feedback on work experience>",
    "education": "<feedback on education>",
    "skills": "<feedback on skills section>",
    "formatting": "<feedback on structure and formatting>"
  }
}

RESUME TO ANALYZE:
${resumeText}`;

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${aiConfig.apiKey}`
        },
        body: JSON.stringify({
            model: modelToUse,
            messages: [
                { role: 'system', content: systemPrompt },
                { role: 'user', content: userPrompt }
            ],
            temperature: 0.7,
            max_tokens: 2000,
            response_format: { type: "json_object" }
        })
    });
    
    if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error?.message || 'API request failed');
    }
    
    const result = await response.json();
    const content = result.choices[0].message.content;
    
    return JSON.parse(content);
}

// Display AI Analysis Results
function displayAIAnalysis(analysis, resumeData) {
    const loadingSpinner = document.getElementById('aiLoadingSpinner');
    const resultsContainer = document.getElementById('aiAnalysisResults');
    
    loadingSpinner.style.display = 'none';
    
    let html = `
        <div style="text-align: center; margin-bottom: 2rem;">
            <div class="score-circle" style="display: inline-flex; margin: 0;">
                ${analysis.overall_score}
            </div>
            <h2 style="margin: 1rem 0;">Grade: ${analysis.grade || 'N/A'}</h2>
            <p style="font-size: 1.1rem; color: var(--text-muted);">${analysis.summary || 'Analysis complete'}</p>
        </div>
        
        <div class="comparison-grid" style="margin-bottom: 2rem;">
            <div class="comparison-item">
                <strong>Overall Score</strong>
                <div style="font-size: 2rem; color: var(--primary-color);">${analysis.overall_score}%</div>
            </div>
            <div class="comparison-item">
                <strong>ATS Compatibility</strong>
                <div style="font-size: 2rem; color: var(--success-color);">${analysis.ats_score || 'N/A'}%</div>
            </div>
        </div>
    `;
    
    // Strengths
    if (analysis.strengths && analysis.strengths.length > 0) {
        html += `
            <div class="ai-analysis-section">
                <h3><i class="fas fa-check-circle"></i> Strengths</h3>
                ${analysis.strengths.map(strength => `
                    <div class="strength-item">
                        <i class="fas fa-thumbs-up"></i>
                        <div>${strength}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    // Weaknesses
    if (analysis.weaknesses && analysis.weaknesses.length > 0) {
        html += `
            <div class="ai-analysis-section">
                <h3><i class="fas fa-exclamation-triangle"></i> Areas for Improvement</h3>
                ${analysis.weaknesses.map(weakness => `
                    <div class="weakness-item">
                        <i class="fas fa-exclamation-circle"></i>
                        <div>${weakness}</div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    // Specific Improvements
    if (analysis.improvements && analysis.improvements.length > 0) {
        html += `
            <div class="ai-analysis-section">
                <h3><i class="fas fa-lightbulb"></i> Specific Recommendations</h3>
                ${analysis.improvements.map(imp => `
                    <div class="suggestion-item">
                        <i class="fas fa-arrow-right"></i>
                        <div>
                            <strong>${imp.section || 'General'}</strong>
                            <p style="margin: 0.5rem 0 0 0;">${imp.suggestion}</p>
                            <small style="color: var(--text-muted);">Priority: ${imp.priority || 'medium'}</small>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;
    }
    
    // Keywords to Add
    if (analysis.keywords_to_add && analysis.keywords_to_add.length > 0) {
        html += `
            <div class="ai-analysis-section">
                <h3><i class="fas fa-tags"></i> Recommended Keywords</h3>
                <p style="color: var(--text-muted); margin-bottom: 1rem;">
                    Add these keywords to improve ATS compatibility and visibility
                </p>
                <div class="keyword-list">
                    ${analysis.keywords_to_add.map(keyword => `
                        <span class="keyword-tag">${keyword}</span>
                    `).join('')}
                </div>
            </div>
        `;
    }
    
    // Detailed Feedback
    if (analysis.detailed_feedback) {
        html += `
            <div class="ai-analysis-section">
                <h3><i class="fas fa-clipboard-list"></i> Detailed Section Feedback</h3>
        `;
        
        Object.entries(analysis.detailed_feedback).forEach(([section, feedback]) => {
            if (feedback) {
                html += `
                    <div style="margin-bottom: 1rem; padding: 1rem; background: var(--light-color); border-radius: 8px;">
                        <strong style="text-transform: capitalize;">${section}:</strong>
                        <p style="margin: 0.5rem 0 0 0;">${feedback}</p>
                    </div>
                `;
            }
        });
        
        html += `</div>`;
    }
    
    // Industry Fit
    if (analysis.industry_fit) {
        html += `
            <div class="ai-analysis-section">
                <h3><i class="fas fa-briefcase"></i> Industry Alignment</h3>
                <p>${analysis.industry_fit}</p>
            </div>
        `;
    }
    
    html += `
        <div style="text-align: center; margin-top: 2rem; padding-top: 2rem; border-top: 2px solid var(--border-color);">
            <button class="btn btn-primary" onclick="closeModal('aiAnalysisModal')">
                <i class="fas fa-check"></i> Close
            </button>
            <button class="btn btn-success" onclick="exportAnalysisReport()">
                <i class="fas fa-download"></i> Export Report
            </button>
        </div>
    `;
    
    resultsContainer.innerHTML = html;
    showToast('AI analysis complete!', 'success');
}

// Save AI Analysis
function saveAIAnalysis(resumeId, analysis) {
    const resumeIndex = resumes.findIndex(r => r.id === resumeId);
    if (resumeIndex >= 0) {
        resumes[resumeIndex].aiAnalysis = analysis;
        resumes[resumeIndex].score = analysis.overall_score;
        resumes[resumeIndex].atsScore = analysis.ats_score;
        localStorage.setItem('resumes', JSON.stringify(resumes));
    }
}

// Export Analysis Report
function exportAnalysisReport() {
    const data = getFormData();
    const analysis = resumes.find(r => r.id === data.id)?.aiAnalysis;
    
    if (!analysis) {
        showToast('No analysis data to export', 'error');
        return;
    }
    
    const report = {
        resume: {
            name: data.personalInfo.fullName,
            date: new Date().toISOString()
        },
        analysis: analysis
    };
    
    const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${data.personalInfo.fullName}_Analysis_Report.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    showToast('Analysis report downloaded', 'success');
}

// Data Management Functions
function exportAllData() {
    const data = {
        resumes: resumes,
        settings: {
            aiEnabled: aiConfig.enabled,
            aiModel: aiConfig.model
        },
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Resume_Builder_Backup_${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    showToast('Data exported successfully', 'success');
}

function importData() {
    document.getElementById('fileImport').click();
}

function handleFileImport(event) {
    const file = event.target.files[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = function(e) {
        try {
            const data = JSON.parse(e.target.result);
            
            if (data.resumes) {
                if (confirm('This will replace all your current resumes. Continue?')) {
                    localStorage.setItem('resumes', JSON.stringify(data.resumes));
                    resumes = data.resumes;
                    loadDashboard();
                    updateStorageInfo();
                    showToast('Data imported successfully', 'success');
                }
            } else {
                showToast('Invalid backup file format', 'error');
            }
        } catch (error) {
            showToast('Error importing data: ' + error.message, 'error');
        }
    };
    reader.readAsText(file);
    
    // Reset input
    event.target.value = '';
}

function clearAllData() {
    if (!confirm('This will delete ALL your resumes and settings. This action cannot be undone. Continue?')) {
        return;
    }
    
    if (!confirm('Are you ABSOLUTELY sure? This will permanently delete all your data.')) {
        return;
    }
    
    localStorage.clear();
    resumes = [];
    aiConfig = { apiKey: '', enabled: false, model: 'gpt-3.5-turbo' };
    
    loadDashboard();
    loadAISettings();
    updateStorageInfo();
    
    showToast('All data cleared', 'info');
}

function updateStorageInfo() {
    const resumeCount = document.getElementById('resumeCount');
    const storageUsed = document.getElementById('storageUsed');
    
    if (resumeCount) {
        resumeCount.textContent = resumes.length;
    }
    
    if (storageUsed) {
        let totalSize = 0;
        for (let key in localStorage) {
            if (localStorage.hasOwnProperty(key)) {
                totalSize += localStorage[key].length + key.length;
            }
        }
        const sizeKB = (totalSize / 1024).toFixed(2);
        storageUsed.textContent = `${sizeKB} KB`;
    }
}

// Theme Management
function changeTheme() {
    const theme = document.getElementById('themeSelect').value;
    localStorage.setItem('theme', theme);
    
    if (theme === 'dark') {
        document.body.classList.add('dark-theme');
    } else {
        document.body.classList.remove('dark-theme');
    }
    
    showToast(`Theme changed to ${theme}`, 'info');
}

// Initialize theme on load
if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-theme');
}
