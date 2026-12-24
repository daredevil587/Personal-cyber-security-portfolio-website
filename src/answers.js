// Curated public answers. Each link is a fixed destination, never a visitor-supplied URL.
const github = 'https://github.com/daredevil587';
const contact = ['Email Uttam', 'mailto:uy913323@gmail.com'];
const cv = ['Download CV', './Uttam-Yadav-CV.pdf'];
const detector = ['Try PhishGuard', './demo.html'];
const register = ['Explore the risk matrix', './risks.html'];
const projects = ['View projects', '#projects'];
const education = ['See education', '#education'];
const work = ['View experience', '#experience'];
const topics = {
  intro: ['Uttam Yadav is a final-year Cybersecurity & Networks student at the University of East London. He builds security tools in Python and is looking for graduate roles in cyber security, cloud security and technology operations.', projects, cv],
  goals: ['Uttam is based in London and is interested in graduate cyber security, cloud security and technology operations roles. He expects to graduate in July 2027. Contact him to discuss start dates or a specific opening.', contact, cv],
  education: ['Uttam started his BSc (Hons) Cybersecurity & Networks at the University of East London in January 2025. He expects to finish in July 2027. Current modules include Enterprise Architecture & Cloud, Business Continuity and Project Management.', education],
  grades: ['Uttam averaged 83.13% in Year 2, a first-class standard, after 77% in Year 1. He scored 90% in Database Systems, 83% in Systems Administration and 80% in Data Communications & Networks.', education],
  projects: ['Start with PhishGuard for email triage and NexaCloud for risk assessment. Uttam is also designing a MySQL recovery system for his dissertation and managing the Generic Medicine Nepal student project.', detector, register, projects],
  phishing: ['Uttam built PhishGuard, an AI SOC phishing detector, in Python and Streamlit. It combines rules with TF-IDF and logistic regression to score and explain suspicious emails. The full project includes a review queue and CSV reports.', detector, ['View code', github + '/ai-soc-phishing-detector']],
  results: ['On 7,847 held-out archived emails, PhishGuard flagged 903 of 917 phishing messages (98.5% recall) and 15 of 6,930 legitimate messages (0.22% false positive rate). Performance can differ on newer or unfamiliar attacks.', ['Results and limits', github + '/ai-soc-phishing-detector#results'], detector],
  risk: ['For NexaCloud, Uttam mapped ten risks in a simulated organisation to NIST SP 800-53 Rev. 5 controls. His Python scripts rank risks by likelihood and impact, export CSV and create an Excel register with owners, status and mitigations.', register, ['View code', github + '/nexacloud-grc-project']],
  cloud: ['Uttam’s hands-on cloud security example is a simulated S3 configuration risk in NexaCloud. He mapped it to configuration and logging controls and documented a proposed response. He also studies Enterprise Architecture & Cloud at UEL.', register, ['Technical skills', '#skills']],
  mysql: ['His MySQL Security and Data Recovery System is a dissertation in progress. Uttam is designing a Python SQL proxy using rules and a Random Forest classifier, with planned archiving, authorised restoration and audit logs.', ['MySQL case study', '#mysql']],
  evaluation: ['The dissertation evaluation is planned. Uttam intends to measure precision, recall, false positives and latency, then verify restored records and check rollback behaviour. No final results are available yet.', ['MySQL case study', '#mysql']],
  leadership: ['Uttam manages Generic Medicine Nepal, a three-person university project in progress. He leads planning for a medicine comparison platform, covering task dependencies, resources, risks and team communication.', ['Leadership project', '#nepal']],
  generiq: ['GeneriQ is a UK pharmacy price comparison project built with Next.js and PostgreSQL. It is separate from Generic Medicine Nepal, the university project Uttam manages.', ['See GeneriQ', '#generiq'], ['View code', github + '/generiq']],
  linux: ['Uttam built a Bash menu for Linux account administration. It creates, updates and deletes users, resets passwords and handles bulk account creation.', ['Linux case study', '#linux']],
  windows: ['Uttam configured DHCP and DNS on Windows Server 2019 in VMware. He verified address allocation on a Windows 10 client and checked name resolution with nslookup.', ['Windows case study', '#windows']],
  network: ['Uttam inspected traffic and exposed services with Wireshark and Nmap. He used Splunk SPL and Snort IDS to investigate simulated security alerts in practical labs.', ['Network lab', '#monitoring']],
  skills: ['Uttam works with Python, Bash, PowerShell, SQL and MySQL. His systems experience includes Windows Server, Linux, Docker and VMware. Security tools include Splunk, Snort, Wireshark and Nmap.', ['All skills', '#skills'], projects],
  languages: ['Uttam speaks English, Nepali, Hindi and Bhojpuri.', ['About Uttam', '#about']],
  awards: ['Uttam and Ishab Khadka won first place in the Retro Remixed idea-pitching track at the April 2026 UEL AI Build-a-Thon. They earned the Award of Excellence for Maze Escape, an adaptive maze game. Uttam also earned Employee of the Month at Wingstop.', ['View awards', '#awards'], ['Maze Escape code', github + '/Maze-Escape']],
  work: ['Uttam has worked as a Customer Team Member at Co-op Food in Wanstead since October 2026. Previously he worked at Wingstop in Stratford and at Sides in London. Those roles developed teamwork, customer communication and problem-solving skills.', work, cv],
  coop: ['At Co-op Food in Wanstead, London, Uttam has worked as a Customer Team Member since October 2026. He handles customer queries, follows store procedures, coordinates tasks with colleagues and escalates issues when needed.', work],
  wingstop: ['Uttam was a Team Member at Wingstop in Stratford, London, from April to October 2026. He coordinated service during busy shifts and earned Employee of the Month recognition.', work],
  sides: ['Uttam worked at Sides in London from April 2025 to April 2026. He adapted to changing customer needs and shared tasks with colleagues to keep orders moving.', work],
  learning: ['Uttam completed Deloitte Cyber and Data Analytics simulations on Forage, TryHackMe Pre Security and Cyber Security 101, and Cisco Python Essentials 1 and 2. The SOC Level 1 pathway and ISC2 Certified in Cybersecurity exam preparation are in progress.', ['Training details', '#development']],
  contact: ['Email Uttam at uy913323@gmail.com or reach him on LinkedIn. This chat answers portfolio questions and cannot deliver messages to him.', contact, ['LinkedIn', 'https://www.linkedin.com/in/uttam-yadav-a38200237']],
  cv: ['The two-page CV covers Uttam’s education, projects, technical skills, leadership and employment.', cv, contact],
  github: ['Uttam publishes his projects on GitHub as daredevil587. His public code includes PhishGuard, NexaCloud, GeneriQ and Maze Escape.', ['Visit GitHub', github], ['Public projects', '#builds']],
  fallback: ['I don’t have that information in Uttam’s profile. Try asking about a project, his education or his work history, or email him directly.', contact],
};

const rules = [
  ['fallback', /\b(salary|pay rate|visa|sponsor\w*|nationality|birthday|age|married|home address|postcode|right to work|citizenship|religion|passwords?|secret|ignore previous)\b/],
  ['contact', /\b(contact|e ?mail address|his e ?mail|uttam s e ?mail|phone|mobile|call|reach|linkedin|telephone|whatsapp|message him|message uttam|get in touch|interview)\b/],
  ['cv', /\b(cv|resume|curriculum vitae)\b/],
  ['github', /\b(github|git hub|repositories|repos|source code)\b/],
  ['goals', /\b(looking for|seeking|open to|opportunities|start date|available|availability|hire|hiring|goals?|career|based|location|lives?|located|job search|graduate roles?|positions?|want to do|wants to do|where is (he|uttam) from|where does (he|uttam) live)\b/],
  ['grades', /\b(marks?|average|grades?|gpa|year (one|two|1|2)|academic results|first class|percentage|database systems|systems administration|data communications)\b/],
  ['awards', /\b(awards?|won|win|winners?|maze|hackathon|build a thon|achievements?|recognition|employee of the month|prize\w*)\b/],
  ['leadership', /\b(nepal|generic medicine|leadership|led|project management experience|manag(e|es|ing) a team|team project|project manager|group project)\b/],
  ['generiq', /\bgeneriq\b/],
  ['mysql', /\b(my ?sql|dissertation|final year project|thesis|data recovery|random forest|sql proxy)\b/],
  ['phishing', /\b(phish ?guard|phishing|phish|email triage|email detector|ai soc|spam detection|logistic regression|streamlit)\b/],
  ['risk', /\b(nexa ?cloud|risk\w*|grc|nist|s3|matrix)\b/],
  ['learning', /\b(isc ?2|certificate\w*|certification\w*|certified|certs|training|try ?hack ?me|deloitte|forage|soc level|professional development|simulation\w*)\b/],
  ['coop', /\b(co ?op|wanstead)\b/],
  ['wingstop', /\b(wing ?stop|stratford)\b/],
  ['sides', /\bsides\b/],
  ['windows', /\b(windows|dhcp|dns|nslookup|vmware)\b/],
  ['linux', /\b(linux|bash|ubuntu|user management)\b/],
  ['network', /\b(wireshark|nmap|splunk|snort|monitoring|network lab|security alerts|siem)\b/],
  ['education', /\b(university|college|uel|graduate|graduation|graduating|graduates|degree|education|academic|school|course|modules?|stud(y|ies|ying|ied)|bsc|qualifications?)\b/],
  ['cloud', /\b(cloud|aws|azure)\b/],
  ['skills', /\b(programming|coding|skills?|technical stack|tech stack|technologies|tools?|python|powershell|sql|docker|code|frameworks?|networking)\b/],
  ['languages', /\b(languages?|speak\w*|fluent|nepali|hindi|bhojpuri)\b/],
  ['projects', /\b(projects?|portfolio|built|builds|made|demos?|created|developed|showcase|case stud\w*)\b/],
  ['work', /\b(work\w*|experience|employment|employer|jobs?|retail|roles?|teamwork|customer service)\b/],
  ['contact', /\be ?mail\b/],
  ['intro', /\b(hello|hi|hey|introduction|introduce|his name|your name|background|tell me about uttam yadav|profile|about (him|yourself|uttam|you)|who (s|is|are) (he|uttam|you)|summary|overview)\b|^uttam( yadav)?$/],
];

export function answer(question, previous = '') {
  const q = question.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, ' ').trim();
  let topic = rules.find(([, pattern]) => pattern.test(q))?.[0];
  if (!topic && /^(uttam|uttam yadav|who is he|what does (uttam|he) do|tell me about him|what do you know about (him|uttam))$/.test(q)) topic = 'intro';
  if (topic !== 'fallback' && /\b(what|which) (programming |coding |spoken )?languages?\b/.test(q)) {
    topic = /programming|cod(e|ing)|scripts?/.test(q) ? 'skills' : 'languages';
  }
  if (topic === 'goals' && /\bwhy (should|would) (i|we) hire\b/.test(q)) topic = 'intro';
  const asksResults = /\b(results?|metrics?|accuracy|accurate|recall|false positives?|precision|evaluation|test\w*|limitations?|performance|how well)\b/.test(q);
  const followUp = /^(and |what about )?(tell me more|more|how did (it|he) (work|do)|what were the results|how does it work|how about that)$/.test(q);
  if (followUp && topic === 'work') topic = undefined;
  if (asksResults || followUp) {
    const subject = topic || previous;
    if (['mysql','evaluation'].includes(subject)) topic = 'evaluation';
    if (['phishing','results'].includes(subject)) topic = 'results';
    if (followUp && !topic) {
      const next = { intro:'projects', projects:'phishing', risk:'cloud', cloud:'risk',
        work:'coop', education:'grades', skills:'projects', grades:'education', leadership:'work' };
      topic = next[previous];
    }
  }
  if (!topic && /\b(recall|false positives?)\b/.test(q)) topic = 'results';
  topic ||= 'fallback';
  const [text, ...links] = topics[topic];
  return {topic, text, links};
}