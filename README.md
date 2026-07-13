# 🎯 AI Job Finder

A web application that helps you find relevant AI/ML jobs based on your resume skills and discover hiring contacts at target companies.

## Features

- **Resume-Based Filtering**: Automatically extracted top 10 keywords/skills from your resume:
  - LLM, RAG, Python, LangGraph, FastAPI, Kubernetes, Machine Learning, PostgreSQL, Cloud, TypeScript

- **Smart Job Search**: Select keywords to filter relevant job opportunities

- **Hiring Contacts Discovery**: When you click a job, the app shows you key hiring contacts at that company:
  - Names and titles
  - LinkedIn profiles
  - Email addresses (where available)

- **Apify Integration**: Ready to scrape real job listings from job boards and LinkedIn

## Setup & Installation

### Prerequisites
- Node.js (v14+)
- npm or yarn
- Your Apify API key (already configured in `.claude/settings.json`)

### Installation

1. **Install dependencies**:
```bash
cd /Users/muskankhandelwal/Documents/job_post_HR_search
npm install
```

2. **Environment Setup** (already done):
- Apify API key is configured in `.env`
- Database and credentials are ready

3. **Start the server**:
```bash
npm start
```

The app will be available at: **http://localhost:3000**

### Development Mode
```bash
npm run dev  # Auto-reloads on file changes
```

## How to Use

1. **Open the app** at http://localhost:3000

2. **Select Keywords** (all 10 are selected by default):
   - Toggle individual keywords on/off
   - Or click "Select All Keywords" to reset
   - All keywords from your resume are pre-selected

3. **Search for Jobs**:
   - Click the "🔍 Search Jobs" button
   - The app fetches jobs matching your selected keywords
   - Jobs appear in the left panel

4. **View Job Details & Find Contacts**:
   - Click any job to see full details
   - Automatically displays hiring contacts at that company
   - Click LinkedIn links or email contacts directly

5. **Reach Out**:
   - Use the hiring contacts to send personalized messages
   - Reference the job posting in your outreach

## Extracted Keywords from Your Resume

Based on your resume analysis, your top 10 skills are:

| Rank | Skill | Frequency |
|------|-------|-----------|
| 1 | LLM / LLM Agents | Appears in multiple roles & projects |
| 2 | RAG (Retrieval Augmented Generation) | Core expertise, multiple projects |
| 3 | Python | Primary language, all roles |
| 4 | LangGraph | Specific framework, current role |
| 5 | FastAPI | Backend framework experience |
| 6 | Kubernetes | DevOps, production systems |
| 7 | Machine Learning | Core domain expertise |
| 8 | PostgreSQL/SQL | Database expertise |
| 9 | Cloud (AWS/GCP) | Infrastructure experience |
| 10 | TypeScript/JavaScript | Secondary languages |

## Architecture

### Frontend (`index.html`)
- Single-page application (SPA)
- Responsive design for desktop and mobile
- Real-time keyword selection
- Job display and modal details

### Backend (`server.js`)
- Express.js REST API
- Two main endpoints:
  - `POST /api/search-jobs` - Search jobs by keywords
  - `POST /api/get-contacts` - Get hiring contacts for a company
  - `POST /api/apify-search` - Trigger Apify scraping (for future use)

### Data Sources
- Currently uses mock data for demonstration
- Ready to integrate with Apify for real job scraping
- LinkedIn integration for hiring contacts discovery

## Next Steps for Real Scraping

To use real job data with Apify:

1. **Configure Apify Actors**:
   - Use `linkedin-jobs-scraper` actor for job listings
   - Use `linkedin-people-scraper` for hiring contacts

2. **Update Backend**:
   ```javascript
   // In server.js, replace mock data with:
   const apifyClient = require('apify-client');
   const client = new apifyClient.ApifyClient({
     token: APIFY_API_KEY,
   });
   
   // Trigger actor runs and fetch results
   ```

3. **Create Job Board Scrapers**:
   - LinkedIn Jobs
   - Glassdoor
   - Indeed
   - AngelList

## API Endpoints

### Search Jobs
```
POST /api/search-jobs
Content-Type: application/json

{
  "keywords": ["LLM", "RAG", "Python"]
}

Response:
{
  "jobs": [
    {
      "id": 1,
      "title": "Senior LLM Engineer",
      "company": "Anthropic",
      "location": "San Francisco, CA",
      "salary": "$200,000 - $300,000",
      "description": "...",
      "url": "..."
    }
  ]
}
```

### Get Hiring Contacts
```
POST /api/get-contacts
Content-Type: application/json

{
  "company": "Anthropic",
  "jobTitle": "Senior LLM Engineer"
}

Response:
{
  "contacts": [
    {
      "name": "Dario Amodei",
      "title": "Co-founder & CEO",
      "linkedin": "https://linkedin.com/in/darioamodei",
      "email": "dario@anthropic.com"
    }
  ]
}
```

## File Structure

```
job_post_HR_search/
├── index.html           # Frontend UI
├── server.js            # Backend API
├── package.json         # Node dependencies
├── .env                 # Environment variables (Apify key)
├── .env.example         # Example env config
├── README.md            # This file
├── Muskan_Khandelwal_AI_2026_07_10.pdf  # Your resume
└── .claude/
    └── settings.json    # Claude Code config with Apify key
```

## Configuration

The Apify API key is stored in:
- `.env` for Node.js application (not committed to git — see `.env.example`)
- `.claude/settings.json` for Claude Code integration (not committed to git)

## Troubleshooting

**Server won't start?**
- Check if port 3000 is already in use: `lsof -i :3000`
- Try a different port: `PORT=3001 npm start`

**Jobs not loading?**
- Verify Apify API key in `.env`
- Check browser console for errors

**Can't find hiring contacts?**
- Company names must match exactly between jobs and contact database
- In production, use LinkedIn API for real data

## Performance Optimizations

Current setup uses mock data for instant response. For production:

1. **Add Caching**:
   - Cache job results to avoid repeated Apify calls
   - Cache contact data from LinkedIn

2. **Database**:
   - Store jobs and contacts in PostgreSQL (your skill!)
   - Implement efficient querying by keywords

3. **Async Processing**:
   - Run Apify scraping in background jobs
   - Use queues for bulk imports

4. **Rate Limiting**:
   - Implement API rate limiting
   - Respect Apify and LinkedIn API limits

## Future Enhancements

- [ ] Real Apify job scraping integration
- [ ] LinkedIn profile scraping for hiring contacts
- [ ] Job application tracking
- [ ] Email templates for outreach
- [ ] Salary insights and trends
- [ ] Company culture ratings
- [ ] Interview preparation resources
- [ ] Resume optimization suggestions
- [ ] Application history and follow-ups
- [ ] Multiple resume support

## Support

For issues or questions:
- Check the README troubleshooting section
- Review the API endpoints documentation
- Check browser console for error messages

## License

MIT License - Feel free to modify and share
