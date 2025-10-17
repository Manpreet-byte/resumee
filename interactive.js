// Enhanced Interactive Features for Resume Builder

// Floating Action Button for Tips
function createFAB() {
    const fab = document.createElement('button');
    fab.className = 'fab';
    fab.innerHTML = '<i class="fas fa-lightbulb"></i>';
    fab.title = 'Resume Tips';
    fab.onclick = () => showTips();
    document.body.appendChild(fab);
}

// Show tips modal
function showTips() {
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'tipsModal';
    modal.innerHTML = `
        <div class="modal-content modal-large">
            <div class="modal-header">
                <h2><i class="fas fa-lightbulb"></i> Resume Writing Tips</h2>
                <button class="modal-close" onclick="closeModal('tipsModal')">&times;</button>
            </div>
            <div class="modal-body">
                <div class="tips-grid">
                    ${generateTipsHTML()}
                </div>
            </div>
        </div>
    `;
    document.body.appendChild(modal);
}

function generateTipsHTML() {
    const tips = [
        {
            icon: 'chart-line',
            title: 'Use Numbers & Metrics',
            description: 'Quantify your achievements with specific numbers, percentages, and metrics to demonstrate impact.',
            example: '<strong>Good:</strong> "Increased sales by 35% in Q2 2024"<br><strong>Bad:</strong> "Helped increase sales"'
        },
        {
            icon: 'pen',
            title: 'Action Verbs',
            description: 'Start bullet points with strong action verbs to make your experience more impactful.',
            example: 'Led, Developed, Implemented, Achieved, Optimized, Designed, Managed, Created'
        },
        {
            icon: 'bullseye',
            title: 'Tailor Your Resume',
            description: 'Customize your resume for each job application by highlighting relevant skills and experiences.',
            example: 'Match keywords from the job description and emphasize relevant experience'
        },
        {
            icon: 'align-left',
            title: 'Keep It Concise',
            description: 'Aim for 1 page if you have less than 10 years of experience, maximum 2 pages for senior roles.',
            example: 'Focus on the most relevant and recent experiences'
        },
        {
            icon: 'spell-check',
            title: 'Proofread Carefully',
            description: 'Check for spelling, grammar, and formatting errors. Ask someone else to review it too.',
            example: 'Use tools like Grammarly or have a friend review your resume'
        },
        {
            icon: 'file-pdf',
            title: 'Format Matters',
            description: 'Use consistent formatting, appropriate fonts, and proper spacing for a professional appearance.',
            example: 'Stick to 1-2 fonts, use consistent spacing, and align elements properly'
        }
    ];
    
    return tips.map(tip => `
        <div class="tip-card">
            <div class="tip-icon"><i class="fas fa-${tip.icon}"></i></div>
            <h3>${tip.title}</h3>
            <p>${tip.description}</p>
            <div class="tip-example">${tip.example}</div>
        </div>
    `).join('');
}

// Progress bar for async operations
function showProgress() {
    const progressBar = document.getElementById('progressBar');
    if (!progressBar) {
        const bar = document.createElement('div');
        bar.id = 'progressBar';
        bar.className = 'progress-bar-container';
        bar.innerHTML = '<div class="progress-bar-fill"></div>';
        document.body.appendChild(bar);
    }
    
    const bar = document.getElementById('progressBar');
    bar.classList.add('active');
    
    const fill = bar.querySelector('.progress-bar-fill');
    let progress = 0;
    
    const interval = setInterval(() => {
        progress += Math.random() * 30;
        if (progress > 90) {
            progress = 90;
            clearInterval(interval);
        }
        fill.style.width = progress + '%';
    }, 200);
    
    return () => {
        clearInterval(interval);
        fill.style.width = '100%';
        setTimeout(() => {
            bar.classList.remove('active');
            fill.style.width = '0%';
        }, 300);
    };
}

// Confetti animation for excellent scores
function showConfetti() {
    const colors = ['#667eea', '#764ba2', '#10b981', '#f59e0b', '#ef4444'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            confetti.style.left = Math.random() * 100 + '%';
            confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
            confetti.style.animationDelay = Math.random() * 0.5 + 's';
            document.body.appendChild(confetti);
            
            setTimeout(() => confetti.remove(), 4000);
        }, i * 30);
    }
}

// Enhanced toast with types
function showEnhancedToast(message, type = 'info', duration = 3000) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    
    const icons = {
        success: 'check-circle',
        error: 'exclamation-circle',
        warning: 'exclamation-triangle',
        info: 'info-circle'
    };
    
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <i class="fas fa-${icons[type]}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s reverse';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

// Skeleton loader for dashboard
function showSkeletonLoader(container) {
    const skeletonHTML = `
        <div class="resume-card">
            <div class="skeleton" style="height: 24px; width: 70%; margin-bottom: 1rem;"></div>
            <div class="skeleton" style="height: 16px; width: 50%; margin-bottom: 0.5rem;"></div>
            <div class="skeleton" style="height: 16px; width: 60%; margin-bottom: 1rem;"></div>
            <div class="skeleton" style="height: 8px; width: 100%; margin-bottom: 1rem;"></div>
            <div style="display: flex; gap: 0.5rem;">
                <div class="skeleton" style="height: 36px; flex: 1;"></div>
                <div class="skeleton" style="height: 36px; flex: 1;"></div>
                <div class="skeleton" style="height: 36px; flex: 1;"></div>
            </div>
        </div>
    `.repeat(3);
    
    container.innerHTML = skeletonHTML;
    
    setTimeout(() => {
        loadDashboard();
    }, 500);
}

// Auto-complete for skills
const popularSkills = [
    'JavaScript', 'Python', 'Java', 'C++', 'React', 'Node.js', 'Angular', 'Vue.js',
    'HTML/CSS', 'TypeScript', 'SQL', 'MongoDB', 'AWS', 'Docker', 'Kubernetes',
    'Git', 'Agile', 'Scrum', 'Leadership', 'Communication', 'Problem Solving',
    'Project Management', 'Data Analysis', 'Machine Learning', 'UI/UX Design'
];

function setupSkillAutocomplete(input) {
    const datalist = document.createElement('datalist');
    datalist.id = 'skillSuggestions';
    
    popularSkills.forEach(skill => {
        const option = document.createElement('option');
        option.value = skill;
        datalist.appendChild(option);
    });
    
    document.body.appendChild(datalist);
    input.setAttribute('list', 'skillSuggestions');
}

// Real-time character count for summaries
function setupCharacterCount() {
    const summary = document.getElementById('summary');
    if (!summary) return;
    
    const counter = document.createElement('div');
    counter.className = 'char-counter';
    counter.style.cssText = 'text-align: right; color: var(--text-muted); font-size: 0.9rem; margin-top: 0.5rem;';
    summary.parentNode.insertBefore(counter, summary.nextSibling);
    
    const updateCount = () => {
        const length = summary.value.length;
        const optimal = length >= 100 && length <= 300;
        counter.innerHTML = `
            <span style="color: ${optimal ? 'var(--success-color)' : 'var(--text-muted)'}">
                ${length} characters
            </span>
            <span style="font-size: 0.8rem;">
                ${length < 100 ? '(Add ' + (100 - length) + ' more)' : 
                  length > 300 ? '(' + (length - 300) + ' too many)' : 
                  '✓ Optimal length'}
            </span>
        `;
    };
    
    summary.addEventListener('input', updateCount);
    updateCount();
}

// Drag and drop for experience items
function makeDraggable(container) {
    let draggedElement = null;
    
    container.addEventListener('dragstart', (e) => {
        if (e.target.classList.contains('array-item')) {
            draggedElement = e.target;
            e.target.style.opacity = '0.5';
        }
    });
    
    container.addEventListener('dragend', (e) => {
        if (e.target.classList.contains('array-item')) {
            e.target.style.opacity = '1';
        }
    });
    
    container.addEventListener('dragover', (e) => {
        e.preventDefault();
        const afterElement = getDragAfterElement(container, e.clientY);
        if (afterElement == null) {
            container.appendChild(draggedElement);
        } else {
            container.insertBefore(draggedElement, afterElement);
        }
    });
}

function getDragAfterElement(container, y) {
    const draggableElements = [...container.querySelectorAll('.array-item:not(.dragging)')];
    
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect();
        const offset = y - box.top - box.height / 2;
        
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

// Keyboard shortcuts
function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + S to save
        if ((e.ctrlKey || e.metaKey) && e.key === 's') {
            e.preventDefault();
            saveResume();
            showEnhancedToast('Resume saved!', 'success', 2000);
        }
        
        // Ctrl/Cmd + P to preview/print
        if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
            e.preventDefault();
            exportPDF();
        }
        
        // Escape to close modals
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                modal.classList.remove('active');
            });
        }
    });
}

// Smart suggestions while typing
function setupSmartSuggestions() {
    const actionVerbs = [
        'Achieved', 'Developed', 'Improved', 'Led', 'Managed', 'Created',
        'Designed', 'Implemented', 'Optimized', 'Increased', 'Reduced',
        'Collaborated', 'Coordinated', 'Established', 'Generated'
    ];
    
    document.querySelectorAll('.exp-desc').forEach(textarea => {
        let suggestionBox = null;
        
        textarea.addEventListener('input', (e) => {
            const lines = e.target.value.split('\n');
            const currentLine = lines[lines.length - 1].trim();
            
            // Suggest action verbs at start of new bullet
            if (currentLine === '•' || currentLine === '-') {
                if (!suggestionBox) {
                    suggestionBox = document.createElement('div');
                    suggestionBox.className = 'suggestion-box';
                    suggestionBox.style.cssText = `
                        position: absolute;
                        background: white;
                        border: 2px solid var(--primary-color);
                        border-radius: 8px;
                        padding: 0.5rem;
                        box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                        z-index: 1000;
                        max-width: 300px;
                    `;
                    
                    const suggestions = actionVerbs.slice(0, 5).map(verb => 
                        `<div style="padding: 0.5rem; cursor: pointer; border-radius: 4px;" 
                              onmouseover="this.style.background='var(--light-color)'" 
                              onmouseout="this.style.background='white'" 
                              onclick="insertSuggestion('${verb}', '${e.target.id}')">${verb}</div>`
                    ).join('');
                    
                    suggestionBox.innerHTML = `
                        <div style="font-weight: 600; margin-bottom: 0.5rem; color: var(--primary-color);">
                            <i class="fas fa-lightbulb"></i> Suggested Action Verbs
                        </div>
                        ${suggestions}
                    `;
                    
                    e.target.parentNode.style.position = 'relative';
                    e.target.parentNode.appendChild(suggestionBox);
                    
                    setTimeout(() => {
                        if (suggestionBox) suggestionBox.remove();
                        suggestionBox = null;
                    }, 5000);
                }
            }
        });
    });
}

function insertSuggestion(verb, textareaId) {
    const textarea = document.getElementById(textareaId);
    if (!textarea) return;
    
    const lines = textarea.value.split('\n');
    lines[lines.length - 1] = '• ' + verb + ' ';
    textarea.value = lines.join('\n');
    textarea.focus();
    
    // Remove suggestion box
    const suggestionBox = textarea.parentNode.querySelector('.suggestion-box');
    if (suggestionBox) suggestionBox.remove();
    
    updatePreview();
}

// Update storage info
function updateStorageInfo() {
    const resumeCount = document.getElementById('resumeCount');
    const storageUsed = document.getElementById('storageUsed');
    
    if (resumeCount) {
        resumeCount.textContent = resumes.length;
    }
    
    if (storageUsed) {
        const size = new Blob([JSON.stringify(localStorage)]).size;
        const kb = (size / 1024).toFixed(2);
        storageUsed.textContent = kb + ' KB';
    }
}

// Export all data
function exportAllData() {
    const data = {
        resumes: resumes,
        settings: {
            aiEnabled: localStorage.getItem('aiEnabled'),
            aiModel: localStorage.getItem('aiModel')
        },
        exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `resume-builder-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    showEnhancedToast('Data exported successfully!', 'success');
}

// Import data
function importData() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    
    input.onchange = (e) => {
        const file = e.target.files[0];
        const reader = new FileReader();
        
        reader.onload = (event) => {
            try {
                const data = JSON.parse(event.target.result);
                
                if (data.resumes) {
                    resumes = data.resumes;
                    localStorage.setItem('resumes', JSON.stringify(resumes));
                }
                
                if (data.settings) {
                    Object.keys(data.settings).forEach(key => {
                        if (data.settings[key]) {
                            localStorage.setItem(key, data.settings[key]);
                        }
                    });
                }
                
                showEnhancedToast('Data imported successfully!', 'success');
                loadDashboard();
                updateStorageInfo();
            } catch (error) {
                showEnhancedToast('Invalid backup file', 'error');
            }
        };
        
        reader.readAsText(file);
    };
    
    input.click();
}

// Initialize interactive features
document.addEventListener('DOMContentLoaded', function() {
    createFAB();
    setupKeyboardShortcuts();
    setupCharacterCount();
    
    // Add draggable attribute to array items
    document.querySelectorAll('[id^="experience"], [id^="education"]').forEach(list => {
        makeDraggable(list);
    });
    
    // Setup skill autocomplete for new skills
    document.addEventListener('click', (e) => {
        if (e.target.textContent.includes('Add Skill')) {
            setTimeout(() => {
                const lastSkillInput = document.querySelector('.skill-name:last-of-type');
                if (lastSkillInput) {
                    setupSkillAutocomplete(lastSkillInput);
                }
            }, 100);
        }
    });
    
    // Update storage info if on settings page
    updateStorageInfo();
    
    // Add tooltips
    document.querySelectorAll('[title]').forEach(el => {
        el.addEventListener('mouseenter', showTooltip);
        el.addEventListener('mouseleave', hideTooltip);
    });
});

// Tooltip functions
function showTooltip(e) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip show';
    tooltip.textContent = e.target.title;
    
    const rect = e.target.getBoundingClientRect();
    tooltip.style.top = (rect.top - 40) + 'px';
    tooltip.style.left = (rect.left + rect.width / 2) + 'px';
    tooltip.style.transform = 'translateX(-50%)';
    
    e.target.tooltipElement = tooltip;
    document.body.appendChild(tooltip);
    
    // Remove title to prevent browser tooltip
    e.target.originalTitle = e.target.title;
    e.target.removeAttribute('title');
}

function hideTooltip(e) {
    if (e.target.tooltipElement) {
        e.target.tooltipElement.remove();
    }
    
    // Restore title
    if (e.target.originalTitle) {
        e.target.title = e.target.originalTitle;
    }
}

// Analytics (privacy-friendly, local only)
function trackEvent(category, action) {
    const events = JSON.parse(localStorage.getItem('analytics') || '[]');
    events.push({
        category,
        action,
        timestamp: new Date().toISOString()
    });
    
    // Keep only last 100 events
    if (events.length > 100) {
        events.shift();
    }
    
    localStorage.setItem('analytics', JSON.stringify(events));
}

// Call this when user performs actions
// trackEvent('Resume', 'Created');
// trackEvent('Resume', 'Analyzed');
// trackEvent('Resume', 'Downloaded');
