const DEFAULT_PORTFOLIO_DATA = {
  profile: {
    name: "RACHIT PATODIYA",
    role: "DIGITAL MARKETER",
    avatar: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='150' height='150' viewBox='0 0 150 150'><rect width='100%' height='100%' fill='%232c3e50'/><text x='50%' y='55%' font-family='Arial, sans-serif' font-size='48' fill='%23ffffff' text-anchor='middle' dominant-baseline='middle'>RP</text></svg>",
    tagline: "DIGITAL MARKETER | SEO SPECIALIST | LEAD GENERATION",
    about: "Creative and data-driven marketing graduate with a passion for digital marketing, seeking an entry-level position to leverage skills in SEO, SEM, social media marketing and analytics to drive brand growth.",
    email: "patodrachit45@gmail.com",
    phone: "7359747911",
    address: "Surat, Gujarat",
    linkedin: "https://linkedin.com/in/rachit-patodiya-612708219",
    languages: ["Hindi", "English"],
    interests: ["Dancing", "Table Tennis", "Volleyball"]
  },
  workExperience: [
    {
      id: "exp1",
      company: "Future Vision Computers",
      location: "Surat",
      role: "Digital Marketing Intern",
      duration: "Dec 2025 - Feb 2026",
      highlights: [
        "Created SEO-optimized blogs and website articles to improve organic visibility and support digital marketing goals.",
        "Conducted keyword research and implemented On-Page SEO techniques including meta descriptions, structured headings, and content optimization."
      ]
    },
    {
      id: "exp2",
      company: "DANCE CHAOS",
      location: "Surat",
      role: "Graphic Design Intern",
      duration: "April 2022 - April 2024",
      highlights: [
        "Designed posters, flyers, banners, and brochures for dance classes, events, and workshops.",
        "Created engaging social media content (Instagram posts, stories, announcements) to boost online visibility.",
        "Developed marketing visuals aligned with instructors' vision for student outreach."
      ]
    }
  ],
  education: [
    {
      id: "edu1",
      degree: "MBA IN MARKETING [Pursuing]",
      institution: "Alliance University",
      location: "Bangalore",
      duration: "Jan 2025 - Jan 2027",
      grade: ""
    },
    {
      id: "edu2",
      degree: "Diploma in Digital Marketing",
      institution: "Future Vision Computers",
      location: "Surat",
      duration: "June 2024 - Nov 2024",
      grade: "Grade : A+"
    },
    {
      id: "edu3",
      degree: "BBA IN MARKETING",
      institution: "Dr. D. Y. Patil Vidyapeeth",
      location: "Pune",
      duration: "June 2021 - Aug 2024",
      grade: "CGPA : 7.83/8"
    }
  ],
  skills: [
    { name: "Lead Generation", level: 90 },
    { name: "Social Media Marketing", level: 85 },
    { name: "Meta Ads", level: 80 },
    { name: "Canva", level: 95 },
    { name: "SEO", level: 85 },
    { name: "Basic Graphic Design", level: 85 },
    { name: "Content Writing", level: 80 },
    { name: "Keyword Research", level: 90 }
  ],
  projects: [
    {
      id: "proj1",
      title: "YouTube Channel Management (Rachit the Dancer)",
      description: "Managed content, thumbnails & SEO to improve CTR and reach. Increased channel growth to 12+ subscribers and 2K+ views.",
      category: "Social Media",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'><rect width='100%' height='100%' fill='%231b2336'/><path d='M80 180 L160 110 L240 140 L320 60' fill='none' stroke='%23f59e0b' stroke-width='4'/><circle cx='80' cy='180' r='6' fill='%23ffffff'/><circle cx='160' cy='110' r='6' fill='%23ffffff'/><circle cx='240' cy='140' r='6' fill='%23ffffff'/><circle cx='320' cy='60' r='6' fill='%23ffffff'/><text x='50%' y='85%' font-family='Arial, sans-serif' font-size='16' fill='%239ca3af' text-anchor='middle'>YouTube channel metrics</text></svg>",
      link: "https://youtube.com"
    },
    {
      id: "proj2",
      title: "Social Media Campaign - Lehenga Collection",
      description: "Designed posts to increase engagement and brand visibility.",
      category: "Social Media",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'><rect width='100%' height='100%' fill='%231b2336'/><rect x='80' y='50' width='240' height='130' rx='10' fill='none' stroke='%23f59e0b' stroke-width='4'/><circle cx='120' cy='90' r='20' fill='%23f59e0b'/><line x1='160' y1='80' x2='280' y2='80' stroke='%239ca3af' stroke-width='4'/><line x1='160' y1='100' x2='240' y2='100' stroke='%239ca3af' stroke-width='4'/><text x='50%' y='85%' font-family='Arial, sans-serif' font-size='16' fill='%239ca3af' text-anchor='middle'>Social Campaign Lehenga</text></svg>",
      link: ""
    },
    {
      id: "proj3",
      title: "Facebook Ads Campaigns (Freelancer)",
      description: "Generated 150+ high-quality leads in 13 days through targeted Facebook Ads. Achieved 33,000+ impressions, improving brand reach and visibility.",
      category: "Paid Ads",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='250' viewBox='0 0 400 250'><rect width='100%' height='100%' fill='%231b2336'/><path d='M100 190 L100 130 L180 130 L180 80 L260 80 L260 40' fill='none' stroke='%23f59e0b' stroke-width='4'/><text x='50%' y='85%' font-family='Arial, sans-serif' font-size='16' fill='%239ca3af' text-anchor='middle'>Facebook Ads Lead Generation</text></svg>",
      link: ""
    }
  ],
  certifications: [
    { 
      id: "cert1", 
      title: "Digital Marketing Certification – ASDM Institute",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='280' viewBox='0 0 400 280'><rect width='100%' height='100%' fill='%23121824' stroke='%23f59e0b' stroke-width='8'/><rect x='15' y='15' width='370' height='250' fill='none' stroke='%23262f45' stroke-width='2'/><text x='50%' y='35%' font-family='Georgia, serif' font-size='18' fill='%23f59e0b' font-weight='bold' text-anchor='middle'>ASDM INSTITUTE</text><text x='50%' y='55%' font-family='Arial, sans-serif' font-size='12' fill='%239ca3af' text-anchor='middle'>DIGITAL MARKETING CERTIFICATION</text><text x='50%' y='75%' font-family='Arial, sans-serif' font-size='14' fill='%23ffffff' text-anchor='middle'>Awarded to Rachit Patodiya</text><circle cx='200' cy='210' r='20' fill='%23f59e0b'/><path d='M192 225 L200 205 L208 225 Z' fill='%23d97706'/></svg>" 
    },
    { 
      id: "cert2", 
      title: "Digital Marketing Certification – IIM Bangalore (SWAYAM)",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='280' viewBox='0 0 400 280'><rect width='100%' height='100%' fill='%23121824' stroke='%23f59e0b' stroke-width='8'/><rect x='15' y='15' width='370' height='250' fill='none' stroke='%23262f45' stroke-width='2'/><text x='50%' y='35%' font-family='Georgia, serif' font-size='18' fill='%23f59e0b' font-weight='bold' text-anchor='middle'>IIM BANGALORE</text><text x='50%' y='55%' font-family='Arial, sans-serif' font-size='12' fill='%239ca3af' text-anchor='middle'>DIGITAL MARKETING CERTIFICATION</text><text x='50%' y='75%' font-family='Arial, sans-serif' font-size='14' fill='%23ffffff' text-anchor='middle'>Awarded to Rachit Patodiya</text><circle cx='200' cy='210' r='20' fill='%23f59e0b'/><path d='M192 225 L200 205 L208 225 Z' fill='%23d97706'/></svg>"
    },
    { 
      id: "cert3", 
      title: "Platform Business Model – IIM Bangalore (SWAYAM)",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='280' viewBox='0 0 400 280'><rect width='100%' height='100%' fill='%23121824' stroke='%23f59e0b' stroke-width='8'/><rect x='15' y='15' width='370' height='250' fill='none' stroke='%23262f45' stroke-width='2'/><text x='50%' y='35%' font-family='Georgia, serif' font-size='18' fill='%23f59e0b' font-weight='bold' text-anchor='middle'>IIM BANGALORE</text><text x='50%' y='55%' font-family='Arial, sans-serif' font-size='12' fill='%239ca3af' text-anchor='middle'>PLATFORM BUSINESS MODEL</text><text x='50%' y='75%' font-family='Arial, sans-serif' font-size='14' fill='%23ffffff' text-anchor='middle'>Awarded to Rachit Patodiya</text><circle cx='200' cy='210' r='20' fill='%23f59e0b'/><path d='M192 225 L200 205 L208 225 Z' fill='%23d97706'/></svg>"
    },
    { 
      id: "cert4", 
      title: "Canva Bootcamp – Let's Upgrade",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='280' viewBox='0 0 400 280'><rect width='100%' height='100%' fill='%23121824' stroke='%23f59e0b' stroke-width='8'/><rect x='15' y='15' width='370' height='250' fill='none' stroke='%23262f45' stroke-width='2'/><text x='50%' y='35%' font-family='Georgia, serif' font-size='18' fill='%23f59e0b' font-weight='bold' text-anchor='middle'>LET'S UPGRADE</text><text x='50%' y='55%' font-family='Arial, sans-serif' font-size='12' fill='%239ca3af' text-anchor='middle'>CANVA BOOTCAMP PARTICIPANT</text><text x='50%' y='75%' font-family='Arial, sans-serif' font-size='14' fill='%23ffffff' text-anchor='middle'>Awarded to Rachit Patodiya</text><circle cx='200' cy='210' r='20' fill='%23f59e0b'/><path d='M192 225 L200 205 L208 225 Z' fill='%23d97706'/></svg>"
    },
    { 
      id: "cert5", 
      title: "Wing the Dance Camp – Dance Chaos",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='280' viewBox='0 0 400 280'><rect width='100%' height='100%' fill='%23121824' stroke='%23f59e0b' stroke-width='8'/><rect x='15' y='15' width='370' height='250' fill='none' stroke='%23262f45' stroke-width='2'/><text x='50%' y='35%' font-family='Georgia, serif' font-size='18' fill='%23f59e0b' font-weight='bold' text-anchor='middle'>DANCE CHAOS</text><text x='50%' y='55%' font-family='Arial, sans-serif' font-size='12' fill='%239ca3af' text-anchor='middle'>WING THE DANCE CAMP</text><text x='50%' y='75%' font-family='Arial, sans-serif' font-size='14' fill='%23ffffff' text-anchor='middle'>Awarded to Rachit Patodiya</text><circle cx='200' cy='210' r='20' fill='%23f59e0b'/><path d='M192 225 L200 205 L208 225 Z' fill='%23d97706'/></svg>"
    },
    { 
      id: "cert6", 
      title: "Participant – IIM Udaipur Summer Intensive Program (2024)",
      image: "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='280' viewBox='0 0 400 280'><rect width='100%' height='100%' fill='%23121824' stroke='%23f59e0b' stroke-width='8'/><rect x='15' y='15' width='370' height='250' fill='none' stroke='%23262f45' stroke-width='2'/><text x='50%' y='35%' font-family='Georgia, serif' font-size='18' fill='%23f59e0b' font-weight='bold' text-anchor='middle'>IIM UDAIPUR</text><text x='50%' y='55%' font-family='Arial, sans-serif' font-size='12' fill='%239ca3af' text-anchor='middle'>SUMMER INTENSIVE PROGRAM</text><text x='50%' y='75%' font-family='Arial, sans-serif' font-size='14' fill='%23ffffff' text-anchor='middle'>Awarded to Rachit Patodiya</text><circle cx='200' cy='210' r='20' fill='%23f59e0b'/><path d='M192 225 L200 205 L208 225 Z' fill='%23d97706'/></svg>"
    }
  ],
  achievements: [
    { id: "ach1", title: "Winner – Reel Dance Talent (2022)" },
    { id: "ach2", title: "Generated 150+ leads in 13 days through targeted Facebook Ads." },
    { id: "ach3", title: "Achieved 33K+ impressions to boost brand visibility." },
    { id: "ach4", title: "Grew YouTube channel to 12+ subscribers and 2K+ views." }
  ],
  references: [
    {
      id: "ref1",
      name: "Prof. Rahul Goel",
      role: "Assistant professor",
      institution: "Alliance University",
      phone: "+91 8707456062",
      email: "rahul.goel@alliance.edu.in"
    }
  ],
  inbox: []
};

// Ensure database or local storage data matches required schema
function ensureValidSchema(data) {
  if (!data || typeof data !== 'object') {
    return JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA));
  }
  
  let updated = false;
  const keys = ['profile', 'workExperience', 'education', 'skills', 'projects', 'certifications', 'achievements', 'references', 'inbox'];
  
  keys.forEach(k => {
    if (!data[k]) {
      data[k] = DEFAULT_PORTFOLIO_DATA[k];
      updated = true;
    }
  });

  if (data.projects) {
    data.projects.forEach((p, idx) => {
      if (!p.image) {
        // Match default index placeholders
        const defaultProj = DEFAULT_PORTFOLIO_DATA.projects[idx] || DEFAULT_PORTFOLIO_DATA.projects[0];
        p.image = defaultProj.image;
        updated = true;
      }
      if (p.link === undefined) {
        p.link = "";
        updated = true;
      }
    });
  }

  if (data.certifications) {
    data.certifications.forEach((c, idx) => {
      if (!c.image) {
        const defaultCert = DEFAULT_PORTFOLIO_DATA.certifications[idx] || DEFAULT_PORTFOLIO_DATA.certifications[0];
        c.image = defaultCert.image;
        updated = true;
      }
    });
  }

  return data;
}

// Initialize localStorage if not present
function initializeData() {
  if (!localStorage.getItem('portfolioData')) {
    localStorage.setItem('portfolioData', JSON.stringify(DEFAULT_PORTFOLIO_DATA));
  } else {
    try {
      const data = JSON.parse(localStorage.getItem('portfolioData'));
      const validated = ensureValidSchema(data);
      localStorage.setItem('portfolioData', JSON.stringify(validated));
    } catch (e) {
      localStorage.setItem('portfolioData', JSON.stringify(DEFAULT_PORTFOLIO_DATA));
    }
  }
}

// Supabase Cloud Configuration
const SUPABASE_URL = "https://dnmsnoqsqfubbvfldgnn.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRubXNub3FzcWZ1YmJ2ZmxkZ25uIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODMwMDAxOTcsImV4cCI6MjA5ODU3NjE5N30.hnTwVPD5N5mZrV-ugTVNXk6IlFwu4F0wtEBfTEejKqc";

let supabaseClient = null;
if (typeof supabase !== 'undefined') {
  supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
  window.supabaseClient = supabaseClient;
}

function getPortfolioDataSync() {
  initializeData();
  return JSON.parse(localStorage.getItem('portfolioData'));
}

function savePortfolioDataSync(data) {
  localStorage.setItem('portfolioData', JSON.stringify(data));
}

async function getPortfolioData() {
  initializeData();
  const local = getPortfolioDataSync();

  if (!supabaseClient) {
    return local;
  }

  try {
    const { data, error } = await supabaseClient
      .from('portfolio_config')
      .select('data')
      .eq('id', 1)
      .single();

    if (error) {
      if (error.code === 'PGRST116') { // Row not found
        // Seed database with local data
        const seeded = ensureValidSchema(local);
        await supabaseClient.from('portfolio_config').insert([{ id: 1, data: seeded }]);
        savePortfolioDataSync(seeded);
        return seeded;
      }
      console.warn("Supabase fetch error, using local fallback:", error);
      return local;
    }

    if (data && data.data && Object.keys(data.data).length > 0) {
      const validated = ensureValidSchema(data.data);
      // Sync local storage with DB
      savePortfolioDataSync(validated);
      return validated;
    } else {
      // Seed database with local data since database row is empty
      const validated = ensureValidSchema(local);
      await supabaseClient.from('portfolio_config').upsert({ id: 1, data: validated });
      savePortfolioDataSync(validated);
      return validated;
    }
  } catch (err) {
    console.warn("Supabase sync failed, using local storage:", err);
  }

  return local;
}

async function savePortfolioData(data) {
  savePortfolioDataSync(data);
  if (!supabaseClient) return;

  try {
    const { error } = await supabaseClient
      .from('portfolio_config')
      .upsert({ id: 1, data: data, updated_at: new Date().toISOString() });
    
    if (error) {
      console.error("Failed to sync portfolio data to Supabase:", error);
      throw error;
    }
  } catch (err) {
    console.error("Supabase upsert exception:", err);
    throw err;
  }
}

async function fetchInboxMessages() {
  if (!supabaseClient) {
    return getPortfolioDataSync().inbox || [];
  }
  try {
    const { data, error } = await supabaseClient
      .from('inbox_messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) {
      console.warn("Supabase fetch inbox error, using local:", error);
      return getPortfolioDataSync().inbox || [];
    }
    return data || [];
  } catch (err) {
    console.warn("Supabase fetch inbox exception:", err);
    return getPortfolioDataSync().inbox || [];
  }
}

async function deleteInboxMessage(id) {
  if (!supabaseClient) {
    const data = getPortfolioDataSync();
    data.inbox = data.inbox.filter(m => m.id !== id);
    savePortfolioDataSync(data);
    return;
  }
  try {
    if (typeof id === 'number') {
      const { error } = await supabaseClient
        .from('inbox_messages')
        .delete()
        .eq('id', id);
      if (error) throw error;
    } else {
      // Local fallback id
      const data = getPortfolioDataSync();
      data.inbox = data.inbox.filter(m => m.id !== id);
      savePortfolioDataSync(data);
    }
  } catch (err) {
    console.error("Supabase delete message error:", err);
    throw err;
  }
}

async function clearAllInboxMessages() {
  if (!supabaseClient) {
    const data = getPortfolioDataSync();
    data.inbox = [];
    savePortfolioDataSync(data);
    return;
  }
  try {
    const { error } = await supabaseClient
      .from('inbox_messages')
      .delete()
      .neq('id', 0); // deletes all rows
    if (error) throw error;
  } catch (err) {
    console.error("Supabase clear messages error:", err);
    throw err;
  }
}
