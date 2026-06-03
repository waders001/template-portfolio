# How to Use This Template

## What You're Seeing in Live Server:

You'll see `{{YOUR_NAME}}`, `{{YOUR_TITLE}}`, etc. as plain text.  
**This is normal!** These are placeholders you need to replace with your actual information.

## Step-by-Step Personalization:

### Step 1: Replace All Placeholders (Most Important!)

Open **each HTML file** and use **Find & Replace** (Ctrl+H or Cmd+H):

#### In `index.html`:
| Find | Replace With |
|------|---------------|
| `{{YOUR_NAME}}` | Your actual name (e.g., "John Doe") |
| `{{YOUR_TITLE}}` | Your title (e.g., "Frontend Developer") |
| `{{PROJECT_TITLE}}` | Your project name |
| `{{PROJECT_DESCRIPTION}}` | What your project does |
| `{{PROJECT_TECH}}` | Technologies used |

#### In `about.html`:
| Find | Replace With |
|------|---------------|
| `{{YOUR_NAME}}` | Your actual name |
| `{{YOUR_BIO}}` | Your story (2-3 sentences) |
| `{{YOUR_INTERESTS}}` | What you love doing |
| `{{YOUR_CURRENT_FOCUS}}` | What you're learning/building |
| `{{YEARS_EXPERIENCE}}` | Number (e.g., "5+") |

#### In `contact.html`:
| Find | Replace With |
|------|---------------|
| `{{YOUR_NAME}}` | Your actual name |
| `{{YOUR_EMAIL}}` | Your email address |
| `{{YOUR_GITHUB}}` | GitHub username |
| `{{YOUR_LINKEDIN}}` | LinkedIn username |
| `{{YOUR_TWITTER}}` | Twitter handle |

#### In `projects.html`:
| Find | Replace With |
|------|---------------|
| `{{YOUR_NAME}}` | Your actual name |
| `{{PROJECT_TITLE}}` | Your project name |
| `{{PROJECT_DESCRIPTION}}` | Project description |
| `{{PROJECT_TECH}}` | Tech stack |

#### In `js/main.js`:
| Find | Replace With |
|------|---------------|
| `{{YOUR_NAME}}` | Your actual name |
| `{{YOUR_EMAIL}}` | Your email address |

### Step 2: Add Your Projects

In `projects.html`, duplicate this block for each project:
```html
<div class="card" onclick="showProjectDetails('Project Name', 'Description', 'Tech Stack')">
    <i class="fas fa-code"></i>
    <h3>Your Project</h3>
    <p>What this project does.</p>
    <span class="project-tag">Your Tech</span>
</div>