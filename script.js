// Resume Builder - Frontend Only Application
// All data is stored in localStorage

// Global state
let currentResumeId = null;
let resumes = JSON.parse(localStorage.getItem('resumes')) || [];
let currentZoom = 100;
let experienceCount = 0;
let educationCount = 0;
let skillCount = 0;
let projectCount = 0;

// Initialize app
document.addEventListener('DOMContentLoaded', function() {
    setupNavigation();
    loadDashboard();
    
    // Add initial form items
    if (document.getElementById('experienceList')) {
        addExperience();
        addEducation();
        addSkill();
    }
});

// Navigation
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            navigateTo(page);
        });
    });
}

function navigateTo(pageName) {
    // Hide all pages
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    
    // Show target page
    const targetPage = document.getElementById(pageName);
    if (targetPage) {
        targetPage.classList.add('active');
    }
    
    // Update nav links
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        }
    });
    
    // Refresh dashboard if navigating to it
    if (pageName === 'dashboard') {
        loadDashboard();
    }
    
    // Scroll to top
    window.scrollTo(0, 0);
}

// Dashboard Functions
function loadDashboard() {
    const container = document.getElementById('resumesList');
    if (!container) return;
    
    resumes = JSON.parse(localStorage.getItem('resumes')) || [];
    
    if (resumes.length === 0) {
        container.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem;">
                <i class="fas fa-file-alt" style="font-size: 4rem; color: var(--text-muted); margin-bottom: 1rem;"></i>
                <h3>No resumes yet</h3>
                <p style="color: var(--text-muted); margin-bottom: 2rem;">Create your first professional resume</p>
                <button class="btn btn-primary" onclick="navigateTo('builder')">
                    <i class="fas fa-plus"></i> Create Resume
                </button>
            </div>
        `;
        return;
    }
    
    container.innerHTML = resumes.map(resume => `
        <div class="resume-card">
            <h3>${resume.personalInfo.fullName || 'Untitled Resume'}</h3>
            <div class="resume-meta">
                <i class="fas fa-calendar"></i> ${new Date(resume.createdAt).toLocaleDateString()}
                <br>
                <i class="fas fa-palette"></i> ${resume.template.charAt(0).toUpperCase() + resume.template.slice(1)} Template
            </div>
            ${resume.score ? `
                <div class="resume-score">
                    <strong>Score: ${resume.score}%</strong>
                    <div class="score-bar">
                        <div class="score-fill" style="width: ${resume.score}%"></div>
                    </div>
                </div>
            ` : ''}
            <div class="resume-actions">
                <button class="btn btn-sm btn-primary" onclick="editResume('${resume.id}')">
                    <i class="fas fa-edit"></i> Edit
                </button>
                <button class="btn btn-sm btn-info" onclick="analyzeResumeById('${resume.id}')">
                    <i class="fas fa-chart-line"></i> Analyze
                </button>
                <button class="btn btn-sm btn-success" onclick="downloadResume('${resume.id}')">
                    <i class="fas fa-download"></i> PDF
                </button>
                <button class="btn btn-sm btn-remove" onclick="deleteResume('${resume.id}')">
                    <i class="fas fa-trash"></i>
                </button>
            </div>
        </div>
    `).join('');
}

function editResume(id) {
    const resume = resumes.find(r => r.id === id);
    if (!resume) return;
    
    currentResumeId = id;
    
    // Load resume data into form
    document.getElementById('resumeId').value = id;
    document.getElementById('templateSelect').value = resume.template;
    document.getElementById('fullName').value = resume.personalInfo.fullName || '';
    document.getElementById('email').value = resume.personalInfo.email || '';
    document.getElementById('phone').value = resume.personalInfo.phone || '';
    document.getElementById('location').value = resume.personalInfo.location || '';
    document.getElementById('linkedin').value = resume.personalInfo.linkedin || '';
    document.getElementById('website').value = resume.personalInfo.website || '';
    document.getElementById('summary').value = resume.summary || '';
    
    // Clear and load experience
    document.getElementById('experienceList').innerHTML = '';
    experienceCount = 0;
    resume.experience.forEach(exp => addExperience(exp));
    
    // Clear and load education
    document.getElementById('educationList').innerHTML = '';
    educationCount = 0;
    resume.education.forEach(edu => addEducation(edu));
    
    // Clear and load skills
    document.getElementById('skillsList').innerHTML = '';
    skillCount = 0;
    resume.skills.forEach(skill => addSkill(skill));
    
    // Clear and load projects
    document.getElementById('projectsList').innerHTML = '';
    projectCount = 0;
    resume.projects.forEach(proj => addProject(proj));
    
    navigateTo('builder');
    updatePreview();
}

function deleteResume(id) {
    if (!confirm('Are you sure you want to delete this resume?')) return;
    
    resumes = resumes.filter(r => r.id !== id);
    localStorage.setItem('resumes', JSON.stringify(resumes));
    loadDashboard();
    showToast('Resume deleted successfully', 'success');
}

// Template Selection
function selectTemplate(templateName) {
    document.getElementById('templateSelect').value = templateName;
    navigateTo('builder');
    updatePreview();
}

// Form Functions - Add Items
function addExperience(data = null) {
    const container = document.getElementById('experienceList');
    const index = experienceCount++;
    
    const item = document.createElement('div');
    item.className = 'array-item';
    item.id = `exp-${index}`;
    item.innerHTML = `
        <div class="item-header">
            <h4><i class="fas fa-briefcase"></i> Experience #${index + 1}</h4>
            <button class="btn-remove" onclick="removeItem('exp-${index}')">
                <i class="fas fa-times"></i> Remove
            </button>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Job Title</label>
                <input type="text" class="form-control exp-title" value="${data?.title || ''}" oninput="updatePreview()">
            </div>
            <div class="form-group">
                <label>Company</label>
                <input type="text" class="form-control exp-company" value="${data?.company || ''}" oninput="updatePreview()">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Start Date</label>
                <input type="text" class="form-control exp-start" value="${data?.startDate || ''}" placeholder="Jan 2020" oninput="updatePreview()">
            </div>
            <div class="form-group">
                <label>End Date</label>
                <input type="text" class="form-control exp-end" value="${data?.endDate || ''}" placeholder="Present" oninput="updatePreview()">
            </div>
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="form-control exp-desc" rows="3" placeholder="• Achievement 1&#10;• Achievement 2" oninput="updatePreview()">${data?.description || ''}</textarea>
        </div>
    `;
    container.appendChild(item);
    updatePreview();
}

function addEducation(data = null) {
    const container = document.getElementById('educationList');
    const index = educationCount++;
    
    const item = document.createElement('div');
    item.className = 'array-item';
    item.id = `edu-${index}`;
    item.innerHTML = `
        <div class="item-header">
            <h4><i class="fas fa-graduation-cap"></i> Education #${index + 1}</h4>
            <button class="btn-remove" onclick="removeItem('edu-${index}')">
                <i class="fas fa-times"></i> Remove
            </button>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>Degree</label>
                <input type="text" class="form-control edu-degree" value="${data?.degree || ''}" oninput="updatePreview()">
            </div>
            <div class="form-group">
                <label>Field of Study</label>
                <input type="text" class="form-control edu-field" value="${data?.field || ''}" oninput="updatePreview()">
            </div>
        </div>
        <div class="form-row">
            <div class="form-group">
                <label>School</label>
                <input type="text" class="form-control edu-school" value="${data?.school || ''}" oninput="updatePreview()">
            </div>
            <div class="form-group">
                <label>Graduation Date</label>
                <input type="text" class="form-control edu-date" value="${data?.date || ''}" placeholder="2020" oninput="updatePreview()">
            </div>
        </div>
    `;
    container.appendChild(item);
    updatePreview();
}

function addSkill(data = null) {
    const container = document.getElementById('skillsList');
    const index = skillCount++;
    
    const item = document.createElement('div');
    item.className = 'array-item';
    item.id = `skill-${index}`;
    item.innerHTML = `
        <div class="form-row">
            <div class="form-group">
                <input type="text" class="form-control skill-name" value="${data?.name || ''}" placeholder="Skill name (e.g., JavaScript)" oninput="updatePreview()">
            </div>
            <div class="form-group">
                <select class="form-control skill-level" onchange="updatePreview()">
                    <option value="Beginner" ${data?.level === 'Beginner' ? 'selected' : ''}>Beginner</option>
                    <option value="Intermediate" ${data?.level === 'Intermediate' ? 'selected' : ''}>Intermediate</option>
                    <option value="Advanced" ${data?.level === 'Advanced' || !data ? 'selected' : ''}>Advanced</option>
                    <option value="Expert" ${data?.level === 'Expert' ? 'selected' : ''}>Expert</option>
                </select>
            </div>
            <button class="btn-remove" onclick="removeItem('skill-${index}')" style="height: fit-content;">
                <i class="fas fa-times"></i>
            </button>
        </div>
    `;
    container.appendChild(item);
    updatePreview();
}

function addProject(data = null) {
    const container = document.getElementById('projectsList');
    const index = projectCount++;
    
    const item = document.createElement('div');
    item.className = 'array-item';
    item.id = `proj-${index}`;
    item.innerHTML = `
        <div class="item-header">
            <h4><i class="fas fa-project-diagram"></i> Project #${index + 1}</h4>
            <button class="btn-remove" onclick="removeItem('proj-${index}')">
                <i class="fas fa-times"></i> Remove
            </button>
        </div>
        <div class="form-group">
            <label>Project Name</label>
            <input type="text" class="form-control proj-name" value="${data?.name || ''}" oninput="updatePreview()">
        </div>
        <div class="form-group">
            <label>Description</label>
            <textarea class="form-control proj-desc" rows="2" oninput="updatePreview()">${data?.description || ''}</textarea>
        </div>
        <div class="form-group">
            <label>URL (optional)</label>
            <input type="url" class="form-control proj-url" value="${data?.url || ''}" oninput="updatePreview()">
        </div>
    `;
    container.appendChild(item);
    updatePreview();
}

function removeItem(id) {
    const item = document.getElementById(id);
    if (item) {
        item.remove();
        updatePreview();
    }
}

// Collect Form Data
function getFormData() {
    return {
        id: document.getElementById('resumeId').value || generateId(),
        template: document.getElementById('templateSelect').value,
        personalInfo: {
            fullName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            location: document.getElementById('location').value,
            linkedin: document.getElementById('linkedin').value,
            website: document.getElementById('website').value
        },
        summary: document.getElementById('summary').value,
        experience: Array.from(document.querySelectorAll('[id^="exp-"]')).map(item => ({
            title: item.querySelector('.exp-title').value,
            company: item.querySelector('.exp-company').value,
            startDate: item.querySelector('.exp-start').value,
            endDate: item.querySelector('.exp-end').value,
            description: item.querySelector('.exp-desc').value
        })),
        education: Array.from(document.querySelectorAll('[id^="edu-"]')).map(item => ({
            degree: item.querySelector('.edu-degree').value,
            field: item.querySelector('.edu-field').value,
            school: item.querySelector('.edu-school').value,
            date: item.querySelector('.edu-date').value
        })),
        skills: Array.from(document.querySelectorAll('[id^="skill-"]')).map(item => ({
            name: item.querySelector('.skill-name').value,
            level: item.querySelector('.skill-level').value
        })),
        projects: Array.from(document.querySelectorAll('[id^="proj-"]')).map(item => ({
            name: item.querySelector('.proj-name').value,
            description: item.querySelector('.proj-desc').value,
            url: item.querySelector('.proj-url').value
        })),
        createdAt: currentResumeId ? resumes.find(r => r.id === currentResumeId)?.createdAt : new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };
}

// Save Resume
function saveResume() {
    const data = getFormData();
    
    if (!data.personalInfo.fullName) {
        showToast('Please enter your full name', 'error');
        return;
    }
    
    if (!data.personalInfo.email) {
        showToast('Please enter your email', 'error');
        return;
    }
    
    const existingIndex = resumes.findIndex(r => r.id === data.id);
    
    if (existingIndex >= 0) {
        resumes[existingIndex] = { ...resumes[existingIndex], ...data };
    } else {
        resumes.push(data);
    }
    
    localStorage.setItem('resumes', JSON.stringify(resumes));
    currentResumeId = data.id;
    document.getElementById('resumeId').value = data.id;
    
    showToast('Resume saved successfully!', 'success');
}

// Live Preview
function updatePreview() {
    const data = getFormData();
    const preview = document.getElementById('resumePreview');
    if (!preview) return;
    
    preview.className = `resume-preview resume-${data.template}`;
    preview.innerHTML = generateResumeHTML(data);
}

function generateResumeHTML(data) {
    const { personalInfo, summary, experience, education, skills, projects } = data;
    
    let html = `
        <div class="resume-header">
            <h1>${personalInfo.fullName || 'Your Name'}</h1>
            <div class="contact-info">
                ${personalInfo.email ? `<span><i class="fas fa-envelope"></i> ${personalInfo.email}</span>` : ''}
                ${personalInfo.phone ? `<span><i class="fas fa-phone"></i> ${personalInfo.phone}</span>` : ''}
                ${personalInfo.location ? `<span><i class="fas fa-map-marker-alt"></i> ${personalInfo.location}</span>` : ''}
                ${personalInfo.linkedin ? `<span><i class="fab fa-linkedin"></i> LinkedIn</span>` : ''}
                ${personalInfo.website ? `<span><i class="fas fa-globe"></i> Website</span>` : ''}
            </div>
        </div>
    `;
    
    if (summary) {
        html += `
            <div class="resume-section">
                <h2>Professional Summary</h2>
                <p>${summary}</p>
            </div>
        `;
    }
    
    if (experience.some(e => e.title || e.company)) {
        html += `<div class="resume-section"><h2>Work Experience</h2>`;
        experience.forEach(exp => {
            if (exp.title || exp.company) {
                html += `
                    <div class="experience-item">
                        <h3>${exp.title || 'Position'}</h3>
                        <div class="meta-info">
                            ${exp.company || 'Company'} | ${exp.startDate || 'Start'} - ${exp.endDate || 'End'}
                        </div>
                        ${exp.description ? `<p>${exp.description.replace(/\n/g, '<br>')}</p>` : ''}
                    </div>
                `;
            }
        });
        html += `</div>`;
    }
    
    if (education.some(e => e.degree || e.school)) {
        html += `<div class="resume-section"><h2>Education</h2>`;
        education.forEach(edu => {
            if (edu.degree || edu.school) {
                html += `
                    <div class="education-item">
                        <h3>${edu.degree || 'Degree'} ${edu.field ? `in ${edu.field}` : ''}</h3>
                        <div class="meta-info">
                            ${edu.school || 'School'} ${edu.date ? `| ${edu.date}` : ''}
                        </div>
                    </div>
                `;
            }
        });
        html += `</div>`;
    }
    
    if (skills.some(s => s.name)) {
        html += `<div class="resume-section"><h2>Skills</h2><div class="skills-grid">`;
        skills.forEach(skill => {
            if (skill.name) {
                html += `
                    <div class="skill-item">
                        <strong>${skill.name}</strong>
                        <div style="font-size: 0.9em; color: var(--text-muted);">${skill.level}</div>
                    </div>
                `;
            }
        });
        html += `</div></div>`;
    }
    
    if (projects.some(p => p.name)) {
        html += `<div class="resume-section"><h2>Projects</h2>`;
        projects.forEach(proj => {
            if (proj.name) {
                html += `
                    <div class="project-item">
                        <h3>${proj.name}</h3>
                        ${proj.description ? `<p>${proj.description}</p>` : ''}
                        ${proj.url ? `<a href="${proj.url}" style="color: var(--primary-color);">${proj.url}</a>` : ''}
                    </div>
                `;
            }
        });
        html += `</div>`;
    }
    
    return html;
}

// Zoom Controls
function zoomIn() {
    currentZoom = Math.min(currentZoom + 10, 150);
    applyZoom();
}

function zoomOut() {
    currentZoom = Math.max(currentZoom - 10, 50);
    applyZoom();
}

function applyZoom() {
    const preview = document.getElementById('resumePreview');
    preview.style.transform = `scale(${currentZoom / 100})`;
    document.getElementById('zoomLevel').textContent = `${currentZoom}%`;
}

// Analysis
function analyzeResume() {
    const data = getFormData();
    const analysis = performAnalysis(data);
    
    // Save score
    const resumeIndex = resumes.findIndex(r => r.id === data.id);
    if (resumeIndex >= 0) {
        resumes[resumeIndex].score = analysis.overall_score;
        localStorage.setItem('resumes', JSON.stringify(resumes));
    }
    
    showAnalysisResults(analysis);
}

function analyzeResumeById(id) {
    const resume = resumes.find(r => r.id === id);
    if (!resume) return;
    
    const analysis = performAnalysis(resume);
    resume.score = analysis.overall_score;
    localStorage.setItem('resumes', JSON.stringify(resumes));
    
    showAnalysisResults(analysis);
}

function performAnalysis(data) {
    const scores = {};
    const recommendations = [];
    
    // Personal Info
    if (!data.personalInfo.fullName) {
        recommendations.push({
            category: 'Personal Info',
            issue: 'Missing full name',
            suggestion: 'Add your full name to make your resume identifiable',
            priority: 'high'
        });
    }
    
    // Summary
    const summaryLength = data.summary.length;
    if (!data.summary) {
        scores.summary = 0;
        recommendations.push({
            category: 'Summary',
            issue: 'No professional summary',
            suggestion: 'Add a compelling professional summary highlighting your key strengths (2-3 sentences)',
            priority: 'high'
        });
    } else if (summaryLength < 100) {
        scores.summary = 50;
        recommendations.push({
            category: 'Summary',
            issue: 'Summary too short',
            suggestion: 'Expand your summary to 100-200 words for better impact',
            priority: 'medium'
        });
    } else {
        scores.summary = 100;
    }
    
    // Experience
    const validExp = data.experience.filter(e => e.title && e.company);
    if (validExp.length === 0) {
        scores.experience = 0;
        recommendations.push({
            category: 'Experience',
            issue: 'No work experience listed',
            suggestion: 'Add your work experience with specific achievements and responsibilities',
            priority: 'high'
        });
    } else {
        scores.experience = Math.min(100, validExp.length * 33);
        
        validExp.forEach((exp, idx) => {
            if (exp.description && !/\d/.test(exp.description)) {
                recommendations.push({
                    category: 'Experience',
                    issue: `Experience #${idx + 1} lacks quantifiable achievements`,
                    suggestion: 'Add specific metrics and numbers (e.g., "Increased sales by 25%", "Managed team of 5")',
                    priority: 'medium'
                });
            }
            if (exp.description && exp.description.length < 50) {
                recommendations.push({
                    category: 'Experience',
                    issue: `Experience #${idx + 1} description is too brief`,
                    suggestion: 'Provide more details about your responsibilities and achievements',
                    priority: 'low'
                });
            }
        });
    }
    
    // Education
    const validEdu = data.education.filter(e => e.degree && e.school);
    if (validEdu.length === 0) {
        scores.education = 0;
        recommendations.push({
            category: 'Education',
            issue: 'No education listed',
            suggestion: 'Add your educational background including degrees and institutions',
            priority: 'high'
        });
    } else {
        scores.education = 100;
    }
    
    // Skills
    const validSkills = data.skills.filter(s => s.name);
    if (validSkills.length === 0) {
        scores.skills = 0;
        recommendations.push({
            category: 'Skills',
            issue: 'No skills listed',
            suggestion: 'Add relevant technical and soft skills for your target position',
            priority: 'high'
        });
    } else if (validSkills.length < 5) {
        scores.skills = 50;
        recommendations.push({
            category: 'Skills',
            issue: 'Limited skills listed',
            suggestion: 'Add more relevant skills (aim for 8-12 skills)',
            priority: 'medium'
        });
    } else {
        scores.skills = 100;
    }
    
    // Projects
    const validProjects = data.projects.filter(p => p.name);
    if (validProjects.length > 0) {
        scores.projects = Math.min(100, validProjects.length * 50);
    } else {
        scores.projects = 0;
        recommendations.push({
            category: 'Projects',
            issue: 'No projects listed',
            suggestion: 'Add relevant projects to showcase your practical experience',
            priority: 'low'
        });
    }
    
    // Calculate overall score
    const weights = {
        summary: 0.15,
        experience: 0.40,
        education: 0.20,
        skills: 0.20,
        projects: 0.05
    };
    
    const overall_score = Math.round(
        Object.keys(weights).reduce((sum, key) => {
            return sum + (scores[key] || 0) * weights[key];
        }, 0)
    );
    
    return {
        overall_score,
        section_scores: scores,
        recommendations: recommendations.sort((a, b) => {
            const priority = { high: 0, medium: 1, low: 2 };
            return priority[a.priority] - priority[b.priority];
        }),
        stats: {
            experience_count: validExp.length,
            education_count: validEdu.length,
            skills_count: validSkills.length,
            projects_count: validProjects.length
        }
    };
}

function showAnalysisResults(analysis) {
    const modal = document.getElementById('analysisModal');
    const resultsContainer = document.getElementById('analysisResults');
    
    let html = `
        <div class="score-circle">
            ${analysis.overall_score}%
        </div>
        <div style="text-align: center; margin-bottom: 2rem;">
            <h3>${getScoreLabel(analysis.overall_score)}</h3>
            <p style="color: var(--text-muted);">${getScoreMessage(analysis.overall_score)}</p>
        </div>
        
        <div class="recommendations">
            <h3>Recommendations (${analysis.recommendations.length})</h3>
    `;
    
    if (analysis.recommendations.length === 0) {
        html += `<p style="color: var(--success-color); text-align: center; padding: 2rem;">
            <i class="fas fa-check-circle" style="font-size: 2rem;"></i><br>
            Excellent! Your resume looks great!
        </p>`;
    } else {
        analysis.recommendations.forEach(rec => {
            html += `
                <div class="recommendation-item recommendation-${rec.priority}">
                    <strong>${rec.category}: ${rec.issue}</strong>
                    <div>${rec.suggestion}</div>
                </div>
            `;
        });
    }
    
    html += `
        </div>
        <div style="margin-top: 2rem; padding: 1.5rem; background: var(--light-color); border-radius: 8px;">
            <h4>Summary Statistics</h4>
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 1rem; margin-top: 1rem;">
                <div><strong>Experience:</strong> ${analysis.stats.experience_count}</div>
                <div><strong>Education:</strong> ${analysis.stats.education_count}</div>
                <div><strong>Skills:</strong> ${analysis.stats.skills_count}</div>
                <div><strong>Projects:</strong> ${analysis.stats.projects_count}</div>
            </div>
        </div>
    `;
    
    resultsContainer.innerHTML = html;
    modal.classList.add('active');
}

function getScoreLabel(score) {
    if (score >= 90) return 'Excellent Resume!';
    if (score >= 75) return 'Great Resume!';
    if (score >= 60) return 'Good Resume';
    if (score >= 40) return 'Needs Improvement';
    return 'Significant Improvements Needed';
}

function getScoreMessage(score) {
    if (score >= 90) return 'Your resume is ready to impress employers!';
    if (score >= 75) return 'Your resume is strong with minor improvements possible';
    if (score >= 60) return 'Your resume is on the right track';
    if (score >= 40) return 'Follow the recommendations to strengthen your resume';
    return 'Focus on the high-priority items first';
}

// Export PDF
function exportPDF() {
    const data = getFormData();
    
    if (!data.personalInfo.fullName) {
        showToast('Please add your name before exporting', 'error');
        return;
    }
    
    // Create a temporary print-friendly version
    const printWindow = window.open('', '_blank');
    const resumeHTML = generateResumeHTML(data);
    
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${data.personalInfo.fullName} - Resume</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: 0 auto; }
                .resume-header { margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 3px solid #667eea; }
                h1 { color: #667eea; font-size: 2rem; margin-bottom: 0.5rem; }
                .contact-info { color: #666; display: flex; flex-wrap: wrap; gap: 1rem; }
                h2 { color: #667eea; font-size: 1.25rem; margin-top: 1.5rem; margin-bottom: 0.75rem; border-bottom: 2px solid #667eea; padding-bottom: 0.25rem; }
                h3 { color: #333; font-size: 1.1rem; margin-bottom: 0.25rem; }
                .meta-info { color: #666; font-style: italic; margin-bottom: 0.5rem; }
                .experience-item, .education-item, .project-item { margin-bottom: 1.25rem; }
                .skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; }
                .skill-item { background: #f5f5f5; padding: 0.5rem; border-radius: 4px; border-left: 3px solid #667eea; }
                p { line-height: 1.6; }
            </style>
        </head>
        <body>
            ${resumeHTML}
        </body>
        </html>
    `);
    
    printWindow.document.close();
    
    setTimeout(() => {
        printWindow.print();
        showToast('Opening print dialog...', 'info');
    }, 250);
}

function downloadResume(id) {
    const resume = resumes.find(r => r.id === id);
    if (!resume) return;
    
    // Create print window
    const printWindow = window.open('', '_blank');
    const resumeHTML = generateResumeHTML(resume);
    
    printWindow.document.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>${resume.personalInfo.fullName} - Resume</title>
            <style>
                * { margin: 0; padding: 0; box-sizing: border-box; }
                body { font-family: Arial, sans-serif; padding: 20px; max-width: 800px; margin: 0 auto; }
                .resume-header { margin-bottom: 1.5rem; padding-bottom: 1rem; border-bottom: 3px solid #667eea; }
                h1 { color: #667eea; font-size: 2rem; margin-bottom: 0.5rem; }
                .contact-info { color: #666; display: flex; flex-wrap: wrap; gap: 1rem; }
                h2 { color: #667eea; font-size: 1.25rem; margin-top: 1.5rem; margin-bottom: 0.75rem; border-bottom: 2px solid #667eea; padding-bottom: 0.25rem; }
                h3 { color: #333; font-size: 1.1rem; margin-bottom: 0.25rem; }
                .meta-info { color: #666; font-style: italic; margin-bottom: 0.5rem; }
                .experience-item, .education-item, .project-item { margin-bottom: 1.25rem; }
                .skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 0.75rem; }
                .skill-item { background: #f5f5f5; padding: 0.5rem; border-radius: 4px; border-left: 3px solid #667eea; }
                p { line-height: 1.6; }
            </style>
        </head>
        <body>
            ${resumeHTML}
        </body>
        </html>
    `);
    
    printWindow.document.close();
    setTimeout(() => {
        printWindow.print();
    }, 250);
}

// Modal Functions
function closeModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

// Click outside modal to close
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.classList.remove('active');
    }
});

// Toast Notifications
function showToast(message, type = 'info') {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
        <span>${message}</span>
    `;
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Utility Functions
function generateId() {
    return 'resume_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
}

// Auto-save every 30 seconds
setInterval(() => {
    if (document.getElementById('builder').classList.contains('active')) {
        const fullName = document.getElementById('fullName').value;
        if (fullName) {
            saveResume();
            console.log('Auto-saved');
        }
    }
}, 30000);

// AI Suggestions Toggle
function toggleAISuggestions() {
    const toggle = document.getElementById('suggestionsToggle');
    const isEnabled = toggle.classList.contains('active');
    
    if (isEnabled) {
        toggle.classList.remove('active');
        aiSuggestions.setEnabled(false);
        showToast('AI suggestions disabled', 'info');
    } else {
        toggle.classList.add('active');
        aiSuggestions.setEnabled(true);
        showToast('AI suggestions enabled! Start typing to see suggestions.', 'success');
    }
}

// Initialize AI suggestions toggle state
document.addEventListener('DOMContentLoaded', function() {
    const suggestionsEnabled = localStorage.getItem('ai_suggestions_enabled') === 'true';
    const toggle = document.getElementById('suggestionsToggle');
    if (toggle && suggestionsEnabled) {
        toggle.classList.add('active');
    }
});
