/**
 * Emphire — MLO Biodata Scoring Engine
 *
 * Items are scored on a provisional unit-weighted basis.
 * Each response option carries a point value (0–4).
 * Raw score is converted to a 0–100 band and a tier label.
 *
 * NOTE: Scoring weights are provisional placeholders pending
 * criterion-related validity study against MLO production data.
 * Replace ITEMS[n].options[m].points with empirically derived weights
 * once criterion groups (high / low producers) are established.
 */

const ITEMS = [
  // ── Achievement & Goal Orientation ──────────────────────────────────
  {
    id: 'q1',
    domain: 'Achievement',
    text: 'When you set a sales or production goal, how often do you actually achieve it?',
    options: [
      { label: 'Rarely',               points: 0 },
      { label: 'Sometimes',            points: 1 },
      { label: 'More often than not',  points: 2 },
      { label: 'Almost always',        points: 3 },
      { label: 'Always',               points: 4 },
    ]
  },
  {
    id: 'q2',
    domain: 'Achievement',
    text: 'How would you describe your approach to tracking your own production numbers?',
    options: [
      { label: 'I rarely track them formally',                   points: 0 },
      { label: 'I check them occasionally',                      points: 1 },
      { label: 'I review them monthly',                          points: 2 },
      { label: 'I review them weekly and adjust my plan',        points: 3 },
      { label: 'I track them daily and set weekly micro-goals',  points: 4 },
    ]
  },

  // ── Prospecting & Business Development ──────────────────────────────
  {
    id: 'q3',
    domain: 'Prospecting',
    text: 'Outside of referrals handed to you, how many new realtor or referral-partner contacts do you typically initiate per month?',
    options: [
      { label: 'None — I rely on inbound leads',  points: 0 },
      { label: '1–2',                             points: 1 },
      { label: '3–5',                             points: 2 },
      { label: '6–10',                            points: 3 },
      { label: 'More than 10',                    points: 4 },
    ]
  },
  {
    id: 'q4',
    domain: 'Prospecting',
    text: 'How would you rate your comfort level with cold outreach (calls, drop-ins, LinkedIn) to build a referral network?',
    options: [
      { label: 'Very uncomfortable',    points: 0 },
      { label: 'Somewhat uncomfortable',points: 1 },
      { label: 'Neutral',               points: 2 },
      { label: 'Comfortable',           points: 3 },
      { label: 'Very comfortable',      points: 4 },
    ]
  },
  {
    id: 'q5',
    domain: 'Prospecting',
    text: 'In a previous role, have you personally built a referral network that generated consistent business?',
    options: [
      { label: 'No experience with this',                       points: 0 },
      { label: 'I tried but had limited success',               points: 1 },
      { label: 'I built a small network (1–5 active partners)', points: 2 },
      { label: 'I built a moderate network (6–15 partners)',    points: 3 },
      { label: 'I built a large, high-producing network',       points: 4 },
    ]
  },

  // ── Persistence & Resilience ─────────────────────────────────────────
  {
    id: 'q6',
    domain: 'Resilience',
    text: 'When a loan falls through at the last minute, which best describes your typical response?',
    options: [
      { label: 'I find it very discouraging and it slows me down significantly',  points: 0 },
      { label: 'It bothers me for a few days before I bounce back',               points: 1 },
      { label: 'I feel frustrated but refocus the same week',                     points: 2 },
      { label: 'I treat it as part of the business and move on quickly',          points: 3 },
      { label: 'I immediately use it as motivation to close the next deal',       points: 4 },
    ]
  },
  {
    id: 'q7',
    domain: 'Resilience',
    text: 'During a prolonged slow market (e.g., rising rates, low inventory), how have you maintained your production?',
    options: [
      { label: 'I haven\'t been through one / my production dropped significantly', points: 0 },
      { label: 'I mostly waited it out',                                            points: 1 },
      { label: 'I reduced expenses and maintained key relationships',               points: 2 },
      { label: 'I actively diversified product mix and referral sources',           points: 3 },
      { label: 'I grew my market share by outworking competitors',                  points: 4 },
    ]
  },

  // ── Financial Motivation & Earnings Orientation ───────────────────────
  {
    id: 'q8',
    domain: 'Motivation',
    text: 'Which work arrangement best motivates you to perform at your peak?',
    options: [
      { label: 'Guaranteed salary with little variable pay',               points: 0 },
      { label: 'Mostly salary with a small bonus',                         points: 1 },
      { label: 'Balanced base salary and commission',                       points: 2 },
      { label: 'Mostly commission with a draw',                             points: 3 },
      { label: 'Pure commission — I want my earnings to reflect my effort', points: 4 },
    ]
  },
  {
    id: 'q9',
    domain: 'Motivation',
    text: 'In your most motivated period as an MLO, what was driving you?',
    options: [
      { label: 'Job security / fear of losing my position',                  points: 0 },
      { label: 'Avoiding conflict or criticism from management',              points: 1 },
      { label: 'Meeting team or company targets',                             points: 2 },
      { label: 'Personal income and financial independence goals',            points: 3 },
      { label: 'A combination of income goals and competitive drive to lead', points: 4 },
    ]
  },

  // ── Relationship Building & Service Orientation ───────────────────────
  {
    id: 'q10',
    domain: 'Relationships',
    text: 'How often do you proactively contact past clients after closing?',
    options: [
      { label: 'Rarely or never',                          points: 0 },
      { label: 'Only if they contact me first',            points: 1 },
      { label: 'On major milestones (anniversaries, etc)', points: 2 },
      { label: 'Quarterly with a newsletter or check-in',  points: 3 },
      { label: 'Regularly on a scheduled follow-up plan',  points: 4 },
    ]
  },
  {
    id: 'q11',
    domain: 'Relationships',
    text: 'How comfortable are you asking a satisfied client for a referral?',
    options: [
      { label: 'Very uncomfortable — I never ask',             points: 0 },
      { label: 'Uncomfortable — I rarely ask',                 points: 1 },
      { label: 'Somewhat comfortable — I ask occasionally',    points: 2 },
      { label: 'Comfortable — I ask most satisfied clients',   points: 3 },
      { label: 'Very comfortable — it\'s a routine part of my process', points: 4 },
    ]
  },

  // ── Self-Development & Industry Knowledge ─────────────────────────────
  {
    id: 'q12',
    domain: 'Development',
    text: 'How do you stay current on mortgage guidelines, rates, and market trends?',
    options: [
      { label: 'I rely on my processor or manager to keep me informed',    points: 0 },
      { label: 'I read updates when they land in my inbox',                points: 1 },
      { label: 'I follow a few industry publications regularly',           points: 2 },
      { label: 'I follow publications, attend webinars, and track rates daily', points: 3 },
      { label: 'I do all of the above plus participate in industry groups', points: 4 },
    ]
  },
  {
    id: 'q13',
    domain: 'Development',
    text: 'In the past two years, have you pursued any additional certifications or training related to mortgage lending?',
    options: [
      { label: 'No, only required CE',                                  points: 0 },
      { label: 'I\'ve attended a few optional webinars',                points: 1 },
      { label: 'I completed one additional course or certification',     points: 2 },
      { label: 'I completed multiple courses or certifications',         points: 3 },
      { label: 'Yes — significantly, including a major designation',    points: 4 },
    ]
  },

  // ── Work Ethic & Time Management ──────────────────────────────────────
  {
    id: 'q14',
    domain: 'WorkEthic',
    text: 'How would you describe your typical workweek as an MLO?',
    options: [
      { label: 'Standard 40 hours, rarely more',                             points: 0 },
      { label: 'Occasionally longer when deals require it',                   points: 1 },
      { label: 'Regularly 45–50 hours with weekend availability for clients', points: 2 },
      { label: '50+ hours; I treat it as building a business',                points: 3 },
      { label: 'I work whenever clients and partners need me — no strict limits', points: 4 },
    ]
  },
  {
    id: 'q15',
    domain: 'WorkEthic',
    text: 'How do you prioritize your pipeline when you have multiple loans in process simultaneously?',
    options: [
      { label: 'I focus on whichever loan is loudest / most urgent',                         points: 0 },
      { label: 'I use a basic to-do list',                                                   points: 1 },
      { label: 'I use a CRM or spreadsheet to track all files and deadlines',                points: 2 },
      { label: 'I have a structured daily workflow with scheduled blocks for each activity', points: 3 },
      { label: 'I use a CRM, daily planning system, and delegate strategically to my team',  points: 4 },
    ]
  },
];

const MAX_SCORE = ITEMS.reduce((sum, item) =>
  sum + Math.max(...item.options.map(o => o.points)), 0);

function scoreAssessment(responses) {
  let raw = 0;
  const domainScores = {};

  ITEMS.forEach(item => {
    const val = parseInt(responses[item.id], 10);
    if (!isNaN(val)) {
      raw += val;
      domainScores[item.domain] = (domainScores[item.domain] || 0) + val;
    }
  });

  const pct = Math.round((raw / MAX_SCORE) * 100);

  let tier, tierLabel;
  if (pct >= 75) {
    tier = 'high';
    tierLabel = 'High Potential';
  } else if (pct >= 50) {
    tier = 'mid';
    tierLabel = 'Moderate Potential';
  } else {
    tier = 'low';
    tierLabel = 'Needs Further Review';
  }

  return { raw, max: MAX_SCORE, pct, tier, tierLabel, domainScores };
}

function getItems() { return ITEMS; }
