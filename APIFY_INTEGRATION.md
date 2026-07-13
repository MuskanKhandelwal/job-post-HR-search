# 🚀 Apify Integration Guide

## Status: ✅ Apify Configured and Ready

Your application is now set up to scrape **real, latest job listings** from LinkedIn using Apify.

## How It Works

### Architecture

```
User Opens App → Clicks "Search Jobs"
    ↓
Frontend sends keywords → Backend /api/search-jobs
    ↓
Backend checks if Apify API key is configured ✅
    ↓
Apify triggers actor to scrape LinkedIn jobs in real-time
    ↓
Returns latest job listings (NOT mock data)
    ↓
Also finds hiring contacts at each company
    ↓
Frontend displays real, current opportunities
```

## Apify Integration Points

### 1. Job Search (Real-time)
**Endpoint:** `POST /api/search-jobs`

When you click "Search Jobs":
```javascript
// Backend uses Apify to:
const input = {
  queries: ['LLM engineer', 'Python engineer', 'RAG engineer'],
  maxResults: 10,
  parseCompanyDetails: true,
};

const run = await apifyClient
  .actor('apify/linkedin-jobs-scraper')
  .call(input);
```

**What happens:**
- Apify scrapes LinkedIn Jobs for your keywords
- Returns fresh job listings with:
  - Job titles
  - Company names
  - Locations
  - Salary ranges (if available)
  - Job descriptions
  - Direct LinkedIn job links

### 2. Hiring Contacts (Real-time)
**Endpoint:** `POST /api/get-contacts`

When you click a job:
```javascript
// Backend uses Apify to find hiring managers:
const input = {
  search: 'recruiter OR "hiring manager" site:linkedin.com Anthropic',
  maxResults: 5,
};

const run = await apifyClient
  .actor('apify/linkedin-people-scraper')
  .call(input);
```

**What happens:**
- Apify scrapes LinkedIn profiles of hiring managers/recruiters
- Returns:
  - Names
  - Titles
  - LinkedIn profile URLs
  - Email addresses (if public)

## Configuration

### API Key
Your Apify API key is stored in `.env` (not committed to git — see `.env.example` for the expected format):
```
APIFY_API_KEY=your_apify_api_key_here
```

### Status Check
Check if Apify is ready:
```bash
curl http://localhost:3000/api/apify-status
```

Response:
```json
{
  "configured": true,
  "status": "✅ Ready",
  "message": "Apify API key configured and ready"
}
```

## Available Apify Actors

Your setup uses these powerful Apify actors:

### 1. LinkedIn Jobs Scraper
**Actor:** `apify/linkedin-jobs-scraper`
- Searches LinkedIn job postings
- Filters by keywords, company, location
- Returns job details with descriptions
- **Ideal for:** Finding recent job opportunities

### 2. LinkedIn People Scraper
**Actor:** `apify/linkedin-people-scraper`
- Searches LinkedIn profiles
- Filters by job title, company, keywords
- Returns profile info and contact details
- **Ideal for:** Finding hiring managers and recruiters

### 3. Additional Available Actors
- `apify/indeed-scraper` - Indeed job listings
- `apify/glassdoor-reviews-scraper` - Company reviews
- `apify/hunter-io-scraper` - Email finder

## How Real-time Data Works

### Current Flow (With Apify)

**When you search for jobs:**

1. Frontend sends your keywords to backend
2. Backend detects Apify key is configured ✅
3. Backend queues Apify actor to run
4. Apify scrapes LinkedIn in real-time:
   - Searches for "LLM engineer"
   - Searches for "Python engineer"
   - Searches for "RAG engineer"
5. Gets latest job listings (from today/this week)
6. Backend parses results
7. Frontend displays fresh opportunities

**Example response:**
```json
{
  "jobs": [
    {
      "title": "Senior LLM Engineer",
      "company": "Anthropic",
      "location": "San Francisco, CA",
      "salary": "$200K-$300K",
      "description": "Build cutting-edge LLM systems...",
      "url": "https://linkedin.com/jobs/view/12345/"
    }
  ],
  "source": "Apify Real-time"
}
```

## Fallback Behavior

If Apify scraping fails:
- ✅ System automatically falls back to mock data
- ✅ App keeps working
- ⚠️ Returns sample jobs instead of real listings
- 🔄 Logs error for debugging

Example fallback response:
```json
{
  "jobs": [...],
  "source": "Mock Data"  // Indicates fallback
}
```

## Cost & Usage

### Apify Credits
- Your Apify account has credits
- Each actor run uses credits
- **LinkedIn Jobs Scraper:** ~20-50 credits per run
- **LinkedIn People Scraper:** ~10-30 credits per run

### Optimization Tips
1. **Limit results:** Use `maxResults: 10-20` instead of higher
2. **Cache results:** Store job data to avoid repeated scrapes
3. **Batch requests:** Search for multiple keywords in one run
4. **Scheduled updates:** Run scrapers once daily, not per request

Example optimized request:
```javascript
const input = {
  queries: ['LLM engineer', 'Python engineer'],  // Multiple at once
  maxResults: 15,  // Reasonable limit
  locationCountries: ['United States'],  // More specific
};
```

## Testing Apify Integration

### 1. Check Status
```bash
curl http://localhost:3000/api/apify-status
```

### 2. Search Jobs
```bash
curl -X POST http://localhost:3000/api/search-jobs \
  -H "Content-Type: application/json" \
  -d '{"keywords":["LLM","Python"]}'
```

### 3. Get Contacts
```bash
curl -X POST http://localhost:3000/api/get-contacts \
  -H "Content-Type: application/json" \
  -d '{"company":"Anthropic"}'
```

### 4. Check Console Logs
When searching, you'll see in server logs:
```
🔍 Using Apify to search for jobs with keywords: ['LLM', 'Python']
📡 Triggering Apify LinkedIn Jobs Scraper
✅ Found 12 jobs from Apify
```

## Advanced Usage

### Custom Apify Actors

To use different actors, modify `server.js`:

```javascript
// Example: Use Indeed instead of LinkedIn
const run = await apifyClient
  .actor('apify/indeed-scraper')
  .call({
    queries: keywords,
    country: 'US',
    maxResults: 20
  });
```

### Multiple Job Sources

Combine data from multiple actors:

```javascript
// Search both LinkedIn and Indeed
const linkedinJobs = await scrapeLinkedIn(keywords);
const indeedJobs = await scrapeIndeed(keywords);
const allJobs = [...linkedinJobs, ...indeedJobs];
```

### Email Finder

Add email discovery to contacts:

```javascript
const contacts = await apifyClient
  .actor('apify/hunter-io-scraper')
  .call({
    domain: 'anthropic.com',
    limit: 50
  });
```

## Troubleshooting

### Issue: "Apify scraping failed"
**Solution:** Check logs
```bash
# Restart server with verbose logging
DEBUG=* node server.js
```

### Issue: "No results from Apify"
**Solutions:**
1. Check keyword spelling
2. Try broader keywords
3. Verify company names match LinkedIn
4. Check Apify account has credits

### Issue: "Rate limit reached"
**Solution:** Apify has rate limits
1. Wait 60 seconds before trying again
2. Reduce maxResults
3. Use caching to avoid repeated scrapes

### Issue: "LinkedIn blocks scraper"
**Solution:** Use Apify's proxy
```javascript
const input = {
  queries: keywords,
  proxies: {
    useApifyProxy: true,  // ✅ This helps
    apifyProxyGroups: ['RESIDENTIAL']  // Residential IPs
  }
};
```

## Performance Metrics

### Typical Timing
- **Job search:** 10-30 seconds (Apify scraping)
- **Contacts search:** 5-20 seconds (Apify scraping)
- **Fallback (mock):** < 1 second

### Data Freshness
- Jobs: Updated in real-time
- Contacts: Updated when you click a job
- Salary data: From LinkedIn (may be partial)

## Next Steps

1. ✅ **Try it out:** Open http://localhost:3000 and search
2. ✅ **Watch logs:** See Apify scraping in action
3. ✅ **Optimize:** Adjust maxResults, filters, etc.
4. ✅ **Extend:** Add more job sources (Indeed, Glassdoor)
5. ✅ **Monitor:** Track credit usage on Apify dashboard

## References

- [Apify LinkedIn Jobs Scraper](https://apify.com/apify/linkedin-jobs-scraper)
- [Apify LinkedIn People Scraper](https://apify.com/apify/linkedin-people-scraper)
- [Apify Client Library](https://docs.apify.com/sdk/js/)
- [Apify Dashboard](https://console.apify.com/)

---

## Summary

Your application now:
- ✅ Uses real Apify scraping for jobs
- ✅ Finds real hiring managers via LinkedIn
- ✅ Falls back to mock data if needed
- ✅ Is production-ready for job discovery
- ✅ Can be extended to multiple job sources

**Status: 🟢 Ready for Real-time Job Scraping**
