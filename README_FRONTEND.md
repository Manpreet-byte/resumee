# Resume Builder & AI Analyzer - Frontend Only

A powerful, AI-integrated resume builder that runs entirely in your browser. No backend required!

## 🌟 Features

### Core Features
- ✅ **Multiple Professional Templates** - 4 beautifully designed resume templates
- ✅ **Live Preview** - See changes in real-time as you build
- ✅ **Auto-Save** - Never lose your work (saves to browser's localStorage)
- ✅ **PDF Export** - Download your resume as PDF with one click
- ✅ **Multiple Resumes** - Create and manage unlimited resumes
- ✅ **Responsive Design** - Works on desktop, tablet, and mobile

### AI-Powered Analysis
- 🤖 **Smart Resume Scoring** - Get comprehensive 0-100 score
- 🤖 **AI-Powered Feedback** - Advanced recommendations using GPT
- 🤖 **ATS Optimization** - Check Applicant Tracking System compatibility
- 🤖 **Keyword Suggestions** - AI recommends industry-specific keywords
- 🤖 **Section-by-Section Feedback** - Detailed analysis of each resume part
- 🤖 **Strengths & Weaknesses** - Identify what works and what needs improvement

### Analysis Types

#### 1. **Basic Analysis** (No API Key Required)
- Resume completeness scoring
- Section-by-section evaluation
- Quantifiable achievement detection
- Missing information identification
- Priority-based recommendations

#### 2. **AI-Powered Analysis** (Requires OpenAI API Key)
- Advanced content quality analysis
- Industry-specific recommendations  
- ATS compatibility score
- Writing style improvements
- Keyword optimization
- Competitive benchmarking

## 🚀 Quick Start

### Option 1: Direct Use (No Installation)
1. Download the files
2. Open `index.html` in any modern web browser
3. Start building your resume!

### Option 2: Local Web Server (Recommended)
```bash
# If you have Python installed:
cd resume
python3 -m http.server 8000

# Or with Node.js:
npx serve

# Then open: http://localhost:8000
```

## 🔑 Setting Up AI Analysis

### Step 1: Get an OpenAI API Key
1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Sign up or log in
3. Create a new API key
4. Copy the key (starts with `sk-`)

### Step 2: Configure in App
1. Click **Settings** in the navigation
2. Paste your API key in the field
3. Click **Save**
4. Enable "AI-Powered Analysis"
5. Choose your preferred model:
   - **GPT-3.5 Turbo** - Fast, affordable (~$0.01 per analysis)
   - **GPT-4** - More accurate (~$0.05 per analysis)
   - **GPT-4 Turbo** - Best quality (~$0.03 per analysis)

### Step 3: Analyze Your Resume
1. Fill in your resume information
2. Click **"AI Analyze"** button
3. Wait 10-30 seconds for comprehensive analysis
4. Review recommendations and improve your resume!

## 📊 What the AI Analyzes

### Overall Scoring
- Content quality and relevance
- Professional presentation
- Industry alignment
- Achievement quantification
- Keyword optimization

### Detailed Feedback Includes
1. **Strengths** - What you're doing well
2. **Weaknesses** - Areas needing improvement
3. **Specific Recommendations** - Actionable suggestions by section
4. **Keyword Suggestions** - Industry-relevant terms to add
5. **ATS Score** - How well it will perform with automated systems
6. **Section Feedback** - Detailed analysis of:
   - Professional Summary
   - Work Experience
   - Education
   - Skills
   - Formatting & Structure

## 💡 Usage Guide

### Creating Your First Resume

1. **Click "Create Your Resume"** on the home page

2. **Choose a Template**
   - Modern: Contemporary design with colors
   - Professional: Classic business style
   - Creative: Bold two-column layout
   - Minimal: Clean and elegant

3. **Fill in Your Information**
   - Personal details (name, contact info)
   - Professional summary (2-3 sentences)
   - Work experience (use bullet points!)
   - Education
   - Skills (with proficiency levels)
   - Projects (optional but recommended)

4. **Save Your Resume**
   - Click "Save" button
   - Resume is stored in your browser

5. **Analyze**
   - Click "Analyze" for basic analysis
   - Click "AI Analyze" for advanced AI feedback

6. **Export**
   - Click "PDF" to download
   - Ready to send to employers!

### Tips for Best Results

#### Professional Summary
✅ 2-3 sentences highlighting key strengths
✅ Include years of experience
✅ Mention your specialty/focus area
❌ Don't use generic phrases

#### Work Experience
✅ Use action verbs (Led, Developed, Increased)
✅ Quantify achievements (e.g., "Increased sales by 25%")
✅ Use bullet points for readability
✅ Focus on results and impact
❌ Don't just list responsibilities

#### Skills
✅ Include 8-12 relevant skills
✅ Mix technical and soft skills
✅ Be honest about proficiency levels
❌ Don't list outdated technologies

## 📁 File Structure

```
resume/
├── index.html           # Main HTML structure
├── styles.css           # All styling
├── script.js            # Core functionality
├── ai-analyzer.js       # AI integration
└── README_FRONTEND.md   # This file
```

## 🔒 Privacy & Security

### Data Storage
- **All data stored locally** in your browser's localStorage
- **No server uploads** - everything stays on your device
- **API key security** - Stored locally, never transmitted except to OpenAI
- **Export/Import** - Full control over your data

### What's Sent to OpenAI
When using AI analysis:
- Your resume content (text only)
- No personal API key details
- No tracking or analytics
- One-time analysis requests

### Clearing Data
- Settings → "Clear All Data" removes everything
- Or clear browser data/localStorage manually

## 💰 Cost Considerations

### Free Features
- Resume building
- All templates
- Basic analysis
- PDF export
- Unlimited resumes

### AI Analysis Costs
Requires OpenAI API key (pay-as-you-go):
- **GPT-3.5 Turbo**: ~$0.01 per analysis
- **GPT-4**: ~$0.05 per analysis  
- **GPT-4 Turbo**: ~$0.03 per analysis

Example: Analyzing 20 resumes with GPT-3.5 = ~$0.20

## 🎨 Available Templates

### 1. Modern
- Clean, contemporary design
- Color accents (purple gradient)
- Best for: Tech, Startups, Creative roles

### 2. Professional
- Classic business style
- Serif fonts, traditional layout
- Best for: Corporate, Finance, Legal

### 3. Creative
- Bold two-column layout
- Sidebar design with skills bars
- Best for: Design, Marketing, Arts

### 4. Minimal
- Simple and elegant
- Maximum whitespace
- Best for: Any industry, maximum versatility

## 🛠️ Troubleshooting

### API Key Not Working
- Ensure key starts with `sk-`
- Check you have API credits in OpenAI account
- Verify internet connection
- Try regenerating the key

### Analysis Takes Too Long
- GPT-4 is slower than GPT-3.5 (but more accurate)
- Check internet connection
- Try again or use basic analysis

### PDF Export Issues
- Use Chrome, Firefox, or Safari (not IE)
- Check browser's print settings
- Allow pop-ups for this site

### Data Not Saving
- Check browser's localStorage is enabled
- Clear browser cache and try again
- Don't use private/incognito mode

### Resume Not Loading
- Check browser console for errors (F12)
- Clear localStorage and create new resume
- Export data before clearing

## 🔄 Data Management

### Exporting Your Data
Settings → Export All Data
- Downloads JSON file with all resumes
- Includes analysis history
- Can be imported later

### Importing Data
Settings → Import Data
- Select previously exported JSON file
- Restores all resumes and settings
- Warning: Replaces current data

### Backup Recommendations
- Export data regularly
- Keep backups before clearing browser data
- Store in multiple locations

## 🚧 Browser Compatibility

### Fully Supported
- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Limited Support
- ⚠️ IE 11 (basic features only, no AI)
- ⚠️ Older mobile browsers

### Required Features
- localStorage API
- Fetch API
- CSS Grid
- ES6 JavaScript

## 📈 Future Enhancements

Planned features:
- [ ] More templates (10+ total)
- [ ] Cover letter generator
- [ ] LinkedIn profile import
- [ ] Multiple language support
- [ ] Collaborative editing
- [ ] Resume version history
- [ ] Interview preparation tips
- [ ] Salary insights
- [ ] Job matching suggestions

## 💬 FAQs

**Q: Do I need an OpenAI account?**  
A: Only for AI analysis. Basic features work without it.

**Q: Is my data secure?**  
A: Yes, everything is stored locally in your browser.

**Q: Can I use this offline?**  
A: Yes for building, but AI analysis requires internet.

**Q: How accurate is the AI analysis?**  
A: Very accurate, using GPT models trained on millions of resumes.

**Q: Can I cancel my OpenAI subscription?**  
A: OpenAI uses pay-as-you-go. No subscription needed.

**Q: What if I change computers?**  
A: Export your data and import on the new device.

**Q: Is this ATS-compatible?**  
A: Yes, templates are designed with ATS in mind.

## 📝 License

This project is open source and free to use.

## 🙏 Credits

- Icons: Font Awesome
- AI: OpenAI GPT Models
- Design: Custom CSS Grid & Flexbox

## 📧 Support

For issues or questions:
1. Check this README
2. Review browser console (F12)
3. Export and backup your data
4. Clear cache and try again

---

**Built with ❤️ for job seekers worldwide**

Start building your perfect resume today! 🚀
