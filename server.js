const express = require('express');
const { ApifyClient } = require('apify-client');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname));

const APIFY_API_KEY = process.env.APIFY_API_KEY;
const apifyClient = new ApifyClient({ token: APIFY_API_KEY });

// Validated, real Apify actors (verified against the Apify store — the
// generic "apify/linkedin-jobs-scraper" and "apify/linkedin-people-scraper"
// actor names used previously do not exist, which is why searches were
// silently falling back to mock data)
const JOBS_ACTOR = 'curious_coder/linkedin-jobs-scraper';
const RECRUITER_ACTOR = 'fabri-lab/linkedin-public-search-lead-extractor';

// API endpoint to search jobs with Apify
app.post('/api/search-jobs', async (req, res) => {
  try {
    const { keywords } = req.body;

    if (!keywords || keywords.length === 0) {
      return res.status(400).json({ error: 'No keywords provided' });
    }

    if (!APIFY_API_KEY) {
      return res.status(500).json({ error: 'Apify API key not configured' });
    }

    // Build a real LinkedIn jobs search URL per keyword (this actor scrapes
    // LinkedIn's public jobs search results page, so it needs actual search URLs,
    // not a "queries" list)
    const searchUrls = keywords.slice(0, 3).map(keyword =>
      `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(keyword + ' engineer')}`
    );

    const input = {
      urls: searchUrls,
      scrapeCompany: false,
      count: 15
    };

    console.log('🔍 Triggering Apify LinkedIn Jobs Scraper with:', input);

    const run = await apifyClient.actor(JOBS_ACTOR).call(input);
    const { items } = await apifyClient.dataset(run.defaultDatasetId).listItems();

    const jobs = items.map(job => ({
      id: job.id,
      title: job.title,
      company: job.companyName,
      location: job.location,
      salary: job.salary || 'Not specified',
      description: job.descriptionText || job.title,
      postedAt: job.postedAt,
      url: job.link
    }));

    console.log(`✅ Found ${jobs.length} real jobs from LinkedIn via Apify`);
    res.json({ jobs, source: 'Apify (LinkedIn Jobs Scraper)' });
  } catch (error) {
    console.error('Error searching jobs via Apify:', error.message);
    res.status(502).json({ error: 'Failed to fetch jobs from Apify', details: error.message });
  }
});

// API endpoint to get real hiring contacts for a company with Apify
app.post('/api/get-contacts', async (req, res) => {
  try {
    const { company } = req.body;

    if (!company) {
      return res.status(400).json({ error: 'Company not provided' });
    }

    if (!APIFY_API_KEY) {
      return res.status(500).json({ error: 'Apify API key not configured' });
    }

    const input = {
      profileScraperMode: 'Short',
      currentJobTitles: ['Recruiter', 'Talent Acquisition', 'Technical Recruiter', 'Hiring Manager', 'Talent Partner'],
      currentCompanyUrls: [company],
      maxItems: 5
    };

    console.log(`🔎 Triggering Apify LinkedIn recruiter search for ${company}:`, input);

    const run = await apifyClient.actor(RECRUITER_ACTOR).call(input);
    const { items } = await apifyClient.dataset(run.defaultDatasetId).listItems();

    const contacts = items
      .filter(person => person.fullName)
      .map(person => ({
        name: person.fullName,
        title: person.headline || person.currentTitle,
        linkedin: person.linkedinUrl,
        email: null // Not available from public profile search — do not fabricate
      }));

    console.log(`✅ Found ${contacts.length} real recruiting contacts at ${company} via Apify`);
    res.json({ contacts, source: 'Apify (LinkedIn Public Search)' });
  } catch (error) {
    console.error(`Error fetching contacts for ${company} via Apify:`, error.message);
    res.status(502).json({ error: 'Failed to fetch contacts from Apify', details: error.message });
  }
});

// Apify status endpoint
app.get('/api/apify-status', async (req, res) => {
  try {
    const hasKey = !!APIFY_API_KEY;

    if (!hasKey) {
      return res.json({
        configured: false,
        message: 'Apify API key not configured',
        status: '❌ No API Key'
      });
    }

    res.json({
      configured: true,
      message: 'Apify API key configured and ready',
      status: '✅ Ready',
      apiKey: APIFY_API_KEY.substring(0, 20) + '...',
      note: 'Real job scraping will run when you search for jobs'
    });
  } catch (error) {
    console.error('Error checking Apify status:', error);
    res.status(500).json({ error: 'Failed to check Apify status' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log('Frontend: http://localhost:3000');
  console.log('Apify API Key configured:', !!APIFY_API_KEY);
});
