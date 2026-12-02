// Draft timeline content, newest first. "need" lists what is still missing for each entry.
export interface Milestone {
  list?: string[];
  chapter?: string;
  year: string;
  title: string;
  subtitle: string;
  location: string;
  description: string;
  mark: string;
  details: string[];
  need: string[];
}

// Chapters, oldest first. "mark" is the large image in each chapter's title banner (src/assets/marks/).
// carry: one sentence on what the chapter gave you for the next. Shown only once written.
export const chapters = [
  { id: 'wchs', short: 'WCHS', name: 'Woodford County High School', headline: 'High School', credentials: [], place: 'Versailles, Kentucky', from: 2013, to: 2017, mark: 'woodford-yellowjacket', accent: '#E4BD25', carry: '' },
  { id: 'uk', short: 'UK', name: 'University of Kentucky', headline: 'Undergraduate Studies', credentials: ['BBA, Business Management', 'BBA, Marketing'], place: 'Lexington, Kentucky', from: 2017, to: 2021, mark: 'uk', accent: '#438CA9', carry: '' },
  { id: 'army', short: 'Army', name: 'United States Army', headline: 'Military Service', credentials: ['Logistics Officer'], place: 'Fort Campbell, Kentucky', from: 2021, to: 2025, mark: 'us-army', accent: '#B74438', carry: '' },
  { id: 'tx', short: 'Texas', name: 'University of Texas at Austin', headline: 'Graduate Studies', credentials: ['MBA, Management Science and Quantitative Methods (STEM)', 'Focus in Brand Management and Strategy'], place: 'Austin, Texas', from: 2025, to: 2027, mark: 'ut-longhorn', accent: '#E4BD25', carry: '' },
];

export const milestones: Milestone[] = [
  { chapter: 'tx', year: '2027', title: 'CCIMS Masters of Marketing', subtitle: 'Incoming Teaching Assistant, Marketing Intelligence Capstone', location: 'Austin, TX', description: '', mark: 'ut-shield', details: [], need: [] },
  { chapter: 'tx', year: '2026', title: 'YETI', subtitle: 'Brand Strategy Practicum', location: 'Austin, TX', description: 'Advised product leadership on growth in the Home & Hydration business.', mark: 'yeti', details: ['YETI Brand Strategy Practicum, Texas McCombs Marketing Fellows (Fall 2026)'], need: ['Your role on the team'] },
  { chapter: 'tx', year: '2026', title: 'Suntory Global Spirits', subtitle: 'Global Brand Manager Intern, Jim Beam', location: 'New York, NY', description: 'Built a global responsible-consumption sponsorship strategy and activation roadmap presented to senior leadership.', mark: 'jim-beam', details: ['Partnered across brand, analytics, innovation and global market teams on sponsorship recommendations'], need: [] },
  { chapter: 'tx', year: '2025 – 2026', title: 'Texas Veterans in Business', subtitle: 'VP of Communications', location: 'Austin, TX', description: '', mark: 'tvib', details: [], need: [] },
  { chapter: 'tx', year: '2025 – 2027', title: 'Texas McCombs Marketing Fellows', subtitle: 'Marketing Fellow', location: 'Austin, TX', description: 'Joined the Texas McCombs Marketing Fellows program.', mark: 'marketing-fellows', details: [], need: [] },
  { chapter: 'army', year: '2024 – 2025', title: '101st Airborne Division', subtitle: 'Director of HR Operations', location: 'Fort Campbell, KY', description: '2024 – 2025', mark: '101st-airborne', details: [], need: [] },
  { chapter: 'army', year: '2022 – 2024', title: '101st Airborne Division', subtitle: 'Logistics Operations Manager', location: 'Fort Campbell, KY', description: '2022 – 2024', mark: 'platoon-emblem', details: [], need: [] },
  { chapter: 'army', year: '2022', title: 'Army Logistics University', subtitle: 'Transportation Basic Officer Leadership Course', location: 'Fort Lee, VA', description: '', mark: 'transportation-corps', details: [], need: [] },
  { chapter: 'army', year: '2021 – 2022', title: 'Officer Candidate School', subtitle: 'Commissioned as a Logistics Officer', location: 'Fort Benning, GA', description: 'Commissioned into the U.S. Army Transportation Corps.', mark: 'ocs', details: [], need: ['What OCS was like'] },
  { chapter: 'uk', year: '2020 – 2021', title: 'Big Ass Fans', subtitle: 'Supply Chain Intern', location: 'Lexington, KY', description: 'Worked as a buyer on the supply chain team.', mark: 'big-ass-fans', details: [], need: ['One accomplishment'] },
  { chapter: 'uk', year: '2019 – 2020', title: 'Marrillia Design & Construction', subtitle: 'Project Management Intern', location: '', description: '', mark: 'marrilla', details: [], need: [] },
  { chapter: 'uk', year: '2019 – 2020', title: 'Greek Sing Philanthropy', subtitle: 'Overall Chair', location: 'Lexington, KY', description: 'Chaired Greek Sing, benefiting Make-A-Wish.', mark: 'make-a-wish', details: [], need: ['Amount raised'] },
  { chapter: 'uk', year: '2018 – 2020', title: 'Interfraternity Council', subtitle: 'President, 2019 – 2020\nVP of Finance, 2018 – 2019', location: 'Lexington, KY', description: 'Led the council and founded the UK IFC Endowment Fund.', mark: 'uk-ifc', details: ['Elected president of UK IFC', 'Founded the UK IFC Endowment Fund'], need: ['Amount raised or members led', 'Photo'] },
  { list: ['Varsity baseball', 'Varsity golf', 'Varsity cross country', "Superintendent's Advisory Council", 'DECA', 'FBLA', 'School news', 'Handbell Choir'], chapter: 'wchs', year: '2013 – 2017', title: 'Athletics & Activities', subtitle: '', location: 'Versailles, KY', description: 'Graduated from high school in Versailles.', mark: 'woodford-yellowjacket', details: [], need: ['Photo'] },
];

// Ironman races, taken off the timeline to be shown somewhere else later. Not rendered.
export const races: Milestone[] = [
  { year: '2026', title: '70.3 Dallas Little Elm', subtitle: 'Half-Distance Finisher', location: 'Dallas, TX', description: 'Completed a 70.3-mile triathlon.', mark: 'im-dallas', details: [], need: ['Race photo'] },
  { year: '2026', title: 'Ironman Texas', subtitle: '140.6 Finisher', location: 'The Woodlands, TX', description: 'Completed a full-distance triathlon and became an Ironman.', mark: 'im-texas', details: ['2.4-mile swim, 112-mile bike, 26.2-mile run'], need: ['Race photo', 'Finish time (optional)'] },
  { year: '2025', title: '70.3 Eagleman', subtitle: 'Half-Distance Finisher', location: 'Cambridge, MD', description: 'Completed a 70.3-mile triathlon.', mark: 'im-eagleman', details: [], need: ['Race photo'] },
  { year: '2025', title: '70.3 Chattanooga', subtitle: 'Half-Distance Finisher', location: 'Chattanooga, TN', description: 'Completed a 70.3-mile triathlon.', mark: 'im-chattanooga', details: [], need: ['Race photo'] },
  { year: '2024', title: '70.3 Louisville', subtitle: 'Half-Distance Finisher', location: 'Louisville, KY', description: 'Completed a 70.3-mile triathlon.', mark: 'im-louisville', details: [], need: ['Race photo'] },
];

export const years = [...new Set(milestones.map((m) => m.year).filter(Boolean))];
export const yearLabel = (y: string) => (y === 'TBD' ? 'Year TBD' : y);
