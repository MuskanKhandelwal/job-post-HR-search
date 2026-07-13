# Quick Start Guide 🚀

## Server is Running! 

The application is **now live** at: **http://localhost:3000**

### What's Ready to Use

✅ **Frontend UI** - Open in your browser  
✅ **Search Jobs API** - Filters by your 10 resume keywords  
✅ **Hiring Contacts API** - Shows people to reach out to  
✅ **Apify Integration** - API key configured  
✅ **Mock Data** - 12 sample jobs with contacts from top tech companies  

---

## How to Use (In Your Browser)

1. **Open**: http://localhost:3000

2. **Select Keywords** (or keep all 10 selected):
   - All your resume keywords are pre-selected:
     - LLM, RAG, Python, LangGraph, FastAPI
     - Kubernetes, Machine Learning, PostgreSQL, Cloud, TypeScript
   - Toggle keywords on/off as needed

3. **Search Jobs** 
   - Click "🔍 Search Jobs" button
   - See jobs matching your skills on the left

4. **Find Hiring Contacts**
   - Click any job to see full details
   - Contacts at that company appear automatically on the right
   - Names, titles, LinkedIn profiles, and emails

5. **Reach Out**
   - Click LinkedIn links to visit profiles
   - Click Email to send messages
   - Reference the job in your message

---

## Sample Jobs Available

Your mock job database has 12 positions ready to test:

| Company | Position | Salary |
|---------|----------|--------|
| Anthropic | Senior LLM Engineer | $200K-$300K |
| OpenAI | AI Research Scientist | $180K-$250K |
| Pinecone | ML Engineer - RAG Systems | $150K-$200K |
| Stripe | Backend Engineer - Python | $180K-$240K |
| Databricks | Data Engineer | $160K-$220K |
| LinkedIn | Senior API Engineer | $190K-$260K |
| Google Cloud | DevOps Engineer | $170K-$230K |
| Tesla | ML Engineer | $180K-$300K |
| DeepMind | Machine Learning Researcher | $170K-$280K |
| Amazon RDS | Database Engineer | $160K-$220K |
| Microsoft Azure | Cloud Solutions Architect | $180K-$240K |
| Vercel | Full Stack Engineer | $140K-$200K |

---

## Testing Checklist

- [ ] Open http://localhost:3000 in browser
- [ ] See all 10 keywords pre-selected in filter
- [ ] Click "Search Jobs" button
- [ ] See 5+ jobs appear (matching selected keywords)
- [ ] Click on a job (e.g., "Senior LLM Engineer" at Anthropic)
- [ ] See job details pop up in modal
- [ ] See 3 hiring contacts appear on the right (Sarah Chen, etc.)
- [ ] Click LinkedIn link to verify it opens
- [ ] Click Email link to open email client
- [ ] Toggle a keyword off (e.g., "RAG") and search again
- [ ] Verify different jobs appear

---

## API Testing (Command Line)

### Search Jobs
```bash
curl -X POST http://localhost:3000/api/search-jobs \
  -H "Content-Type: application/json" \
  -d '{"keywords":["LLM","Python"]}'
```

### Get Hiring Contacts
```bash
curl -X POST http://localhost:3000/api/get-contacts \
  -H "Content-Type: application/json" \
  -d '{"company":"Anthropic","jobTitle":"Senior LLM Engineer"}'
```

---

## Your Resume Keywords

Extracted from: `Muskan_Khandelwal_AI_2026_07_10.pdf`

**Top 10 Skills:**
1. **LLM / LLM Agents** - Your current focus at Humanitarians AI
2. **RAG** - Knowledge graphs, vector databases
3. **Python** - Primary language across all roles
4. **LangGraph** - Agentic frameworks
5. **FastAPI** - Backend API development
6. **Kubernetes** - Production infrastructure
7. **Machine Learning** - Core domain expertise
8. **PostgreSQL** - Database expertise
9. **Cloud (AWS/GCP)** - Infrastructure & deployment
10. **TypeScript/JavaScript** - Web development

---

## Next Steps for Real Data

To replace mock data with real job listings from Apify:

### 1. Install Apify Client
```bash
npm install apify-client
```

### 2. Update server.js to use Apify
```javascript
const { ApifyClient } = require('apify-client');
const client = new ApifyClient({ token: APIFY_API_KEY });

// Run a job scraper
const input = {
  search_terms: ['LLM engineer', 'RAG systems'],
  location: 'Remote',
};
const run = await client.actor('apify/linkedin-jobs-scraper').call(input);
```

### 3. Popular Apify Actors to Use
- `apify/linkedin-jobs-scraper` - Search LinkedIn jobs
- `apify/linkedin-people-scraper` - Find hiring managers
- `apify/glassdoor-reviews-scraper` - Company reviews
- `apify/indeed-scraper` - Indeed job postings

---

## Troubleshooting

**"Cannot reach localhost:3000"**
- Server may have crashed. Run: `npm start`
- Check if port 3000 is in use: `lsof -i :3000`

**"No jobs appear"**
- Check browser console (F12 / Cmd+Opt+J) for errors
- Verify server is running: `curl http://localhost:3000`

**"Contacts don't show up"**
- Company name must match exactly (e.g., "Anthropic" not "anthropic")
- Check the modal opens with job details

**"API returns error"**
- Verify `.env` file has Apify API key set
- Check server logs for detailed error messages

---

## File Structure

```
job_post_HR_search/
├── index.html              # 🎨 Main UI (open in browser)
├── server.js               # ⚙️  Backend API
├── package.json            # 📦 Dependencies
├── .env                    # 🔑 API keys (configured)
├── README.md               # 📖 Full documentation
├── QUICKSTART.md           # 📋 This file
├── Muskan_Khandelwal_AI_2026_07_10.pdf  # Your resume
└── .claude/
    └── settings.json       # Claude Code config
```

---

## Server Commands

```bash
# Start server (normal mode)
npm start

# Start server (auto-reload on changes)
npm run dev

# Stop server
Ctrl + C

# Restart server on different port
PORT=3001 npm start
```

---

## Success! 🎉

Your job finder is ready to use. Open http://localhost:3000 and start discovering opportunities!

**Next: Click through some jobs and verify hiring contacts appear correctly.**
