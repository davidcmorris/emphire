/**
 * Emphire — EmailJS integration
 *
 * Setup:
 *  1. Create a free account at https://emailjs.com
 *  2. Add an Email Service (Gmail, Outlook, etc.) — copy the Service ID
 *  3. Create an Email Template — copy the Template ID
 *     Suggested template variables (use {{variable_name}} in template):
 *       {{candidate_name}}, {{candidate_email}}, {{candidate_phone}},
 *       {{position}}, {{score_pct}}, {{tier_label}}, {{domain_breakdown}},
 *       {{application_summary}}, {{manager_email}}
 *  4. Copy your Public Key from Account > API Keys
 *  5. Replace the three placeholder strings below
 */

const EMAILJS_PUBLIC_KEY  = '3Xa8PaHqfQdkpnILN';
const EMAILJS_SERVICE_ID  = 'service_1km51ga';
const EMAILJS_TEMPLATE_ID = 'template_im727t7';

function initMailer() {
  if (typeof emailjs === 'undefined') {
    console.warn('EmailJS SDK not loaded.');
    return;
  }
  emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
}

/**
 * Send assessment results to the hiring manager.
 * @param {object} params
 * @param {string} params.managerEmail   - recipient
 * @param {object} params.application    - employment application data
 * @param {object} params.scoreResult    - output from scoreAssessment()
 * @returns {Promise}
 */
function sendResults({ managerEmail, application, scoreResult }) {
  if (typeof emailjs === 'undefined') {
    return Promise.reject(new Error('EmailJS not loaded'));
  }

  const domainLines = Object.entries(scoreResult.domainScores)
    .map(([domain, pts]) => `${domain}: ${pts}`)
    .join('\n');

  const loanTypes = Array.isArray(application.loanTypes)
    ? application.loanTypes.join(', ')
    : application.loanTypes || 'N/A';

  const applicationSummary = [
    `Position: ${application.position}`,
    `NMLS: ${application.nmls || 'N/A'}`,
    `Licensed States: ${application.statesLicensed || 'N/A'}`,
    `MLO Experience: ${labelYearsMLO(application.yearsMLO)}`,
    `Best Annual Volume: ${labelVolume(application.avgVolume)}`,
    `Loan Types: ${loanTypes}`,
    `Education: ${labelEducation(application.education)}`,
    `Field of Study: ${application.fieldOfStudy || 'N/A'}`,
    `Current/Recent Employer: ${application.currentEmployer || 'N/A'}`,
  ].join('\n');

  const templateParams = {
    to_email:            managerEmail,
    candidate_name:      `${application.firstName} ${application.lastName}`,
    candidate_email:     application.email,
    candidate_phone:     application.phone,
    candidate_location:  `${application.city}, ${application.state}`,
    position:            application.position,
    score_pct:           scoreResult.pct,
    tier_label:          scoreResult.tierLabel,
    score_raw:           `${scoreResult.raw} / ${scoreResult.max}`,
    domain_breakdown:    domainLines,
    application_summary: applicationSummary,
  };

  return emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams);
}

// ── Label helpers ────────────────────────────────────────────────────────────

function labelYearsMLO(val) {
  const map = { '0': 'Less than 1 year', '1': '1–2 years', '3': '3–5 years',
                '6': '6–10 years', '11': 'More than 10 years' };
  return map[val] || val || 'N/A';
}

function labelVolume(val) {
  const map = { '0': 'N/A', '1': 'Under $5M', '2': '$5M–$10M',
                '3': '$10M–$20M', '4': '$20M–$40M', '5': 'Over $40M' };
  return map[val] || val || 'N/A';
}

function labelEducation(val) {
  const map = { '1': 'High school / GED', '2': 'Some college',
                '3': "Associate's", '4': "Bachelor's", '5': 'Graduate' };
  return map[val] || val || 'N/A';
}
