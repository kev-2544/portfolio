// =============================================================================
// EXPERIENCE, EDUCATION and CERTIFICATIONS — shown under "Experience" and
// "Education" on the home page. Edit the lists below; no other file changes.
//
// ---- window.EXPERIENCE: professional work history (kept separate from projects)
//
// Fields (title, organization and start are required):
//
//   title             job title
//   organization      employer or client name
//   url               optional link to the organisation's website
//   location          e.g. 'Nairobi, Kenya' or 'Remote'   (omit to hide)
//   type              e.g. 'Full-time', 'Contract', 'Internship'   (omit to hide)
//   start             'YYYY-MM'
//   end               'YYYY-MM', or null for a current role ("Present")
//   description       optional short paragraph
//   responsibilities  array of bullet points: what the role involved
//   achievements      array of bullet points: measurable outcomes you can back up
//   stack             array of technologies used (rendered as tags)
//
// Entries are sorted newest first automatically.
// =============================================================================

window.EXPERIENCE = [
  {
    title: 'Full-Stack Developer',
    organization: 'Payd HQ',
    start: '2026-07',
    end: null,
    description:
      'Build and maintain features across the frontend and backend of a fintech product: API integrations, data workflows, and the payment and transaction flows underneath them. When something breaks, I track it down and fix it.',
  },
  {
    title: 'IT & Network Support Engineer Intern',
    organization: 'Safaricom PLC',
    type: 'Internship',
    start: '2025-05',
    end: '2025-12',
    description:
      'Wrote automation scripts to streamline operational workflows, monitored enterprise systems, and worked with engineering teams to diagnose and resolve technical issues.',
  },
  {
    title: 'Web Development, QA & Customer Support',
    organization: 'Payd HQ',
    start: '2024-01',
    end: '2024-05',
    description:
      'Tested backend APIs and application features against requirements: designed test cases, reproduced and documented defects, and worked with developers to get them fixed.',
  },
  {
    title: 'Web Developer & Customer Support Intern',
    organization: 'Pragma',
    type: 'Internship',
    start: '2023-05',
    end: '2023-06',
    description:
      'Helped build web application features in Python, PHP and MySQL, and investigated application and database issues.',
    stack: ['Python', 'PHP', 'MySQL'],
  },
];

// ---- window.EDUCATION: degrees and diplomas. Fields: degree, institution, year.
window.EDUCATION = [
  {
    degree: 'Bachelor of Science in Environment Planning and Management',
    institution: 'Kenyatta University',
    year: '2025',
  },
];

// ---- window.CERTIFICATIONS: Fields: name, issuer, year, url (optional link to the credential).
window.CERTIFICATIONS = [
  { name: 'Certificate in Software Engineering', issuer: 'Power Learn Project', year: '2024' },
  { name: 'Certificate in Computer Software Engineering', issuer: 'W3Schools', year: '2024' },
  { name: 'Web Development', issuer: 'Coursera', year: '2023' },
];
