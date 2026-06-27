const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer-core');

const projectPublicDir = 'C:\\Kunal\\skillKwiz 1\\public';

const chromePaths = [
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe',
  path.join(process.env.LOCALAPPDATA || '', 'Google\\Chrome\\Application\\chrome.exe'),
  path.join(process.env.PROGRAMFILES || '', 'Google\\Chrome\\Application\\chrome.exe'),
  path.join(process.env['PROGRAMFILES(X86)'] || '', 'Google\\Chrome\\Application\\chrome.exe')
].filter(Boolean);

let executablePath = '';
for (const p of chromePaths) {
  if (fs.existsSync(p)) {
    executablePath = p;
    break;
  }
}

if (!executablePath) {
  console.error('Chrome executable not found!');
  process.exit(1);
}

const candidateReportHtml = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body {
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    color: #272727;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact;
  }
  .header {
    background-color: #00418d;
    color: white;
    padding: 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .logo {
    font-size: 28px;
    font-weight: bold;
    letter-spacing: 1px;
  }
  .logo-sub {
    font-size: 12px;
    font-weight: normal;
    opacity: 0.8;
  }
  .report-title {
    font-size: 20px;
    text-align: right;
    text-transform: uppercase;
    letter-spacing: 2px;
  }
  .container {
    padding: 40px;
  }
  .candidate-info {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-bottom: 40px;
    background-color: #f8eef2;
    padding: 20px;
    border-radius: 8px;
    border-left: 5px solid #f73e5d;
  }
  .info-item {
    font-size: 15px;
  }
  .info-label {
    font-weight: bold;
    color: #00418d;
  }
  .score-section {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 40px;
  }
  .score-box {
    background-color: #00418d;
    color: white;
    padding: 20px;
    border-radius: 8px;
    text-align: center;
    width: 45%;
  }
  .score-num {
    font-size: 48px;
    font-weight: bold;
  }
  .score-label {
    font-size: 14px;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
  .skills-table {
    width: 100%;
    border-collapse: collapse;
    margin-bottom: 40px;
  }
  .skills-table th, .skills-table td {
    padding: 12px;
    text-align: left;
    border-bottom: 1px solid #d9d9d9;
  }
  .skills-table th {
    background-color: #335f92;
    color: white;
  }
  .bar-container {
    background-color: #e0e0e0;
    border-radius: 4px;
    width: 100%;
    height: 10px;
  }
  .bar-fill {
    background-color: #f73e5d;
    height: 100%;
    border-radius: 4px;
  }
  .auth-section {
    border: 1px solid #d9d9d9;
    padding: 20px;
    border-radius: 8px;
    background-color: #fafafa;
    margin-bottom: 40px;
  }
  .auth-title {
    color: #00418d;
    font-weight: bold;
    margin-top: 0;
    margin-bottom: 10px;
    display: flex;
    align-items: center;
  }
  .auth-icon {
    margin-right: 8px;
    color: green;
    font-weight: bold;
  }
  .certificate-page {
    page-break-before: always;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    height: 90vh;
    border: 15px solid #00418d;
    padding: 40px;
    text-align: center;
    box-sizing: border-box;
    margin-top: 50px;
  }
  .cert-title {
    font-size: 36px;
    color: #00418d;
    margin-bottom: 10px;
    font-weight: bold;
  }
  .cert-sub {
    font-size: 16px;
    text-transform: uppercase;
    letter-spacing: 2px;
    margin-bottom: 40px;
  }
  .cert-name {
    font-size: 28px;
    font-weight: bold;
    color: #f73e5d;
    border-bottom: 2px solid #00418d;
    padding-bottom: 5px;
    margin-bottom: 20px;
    width: 80%;
    margin-left: auto;
    margin-right: auto;
  }
  .cert-text {
    font-size: 16px;
    line-height: 1.6;
    margin-bottom: 50px;
  }
  .cert-footer {
    display: flex;
    justify-content: space-between;
    width: 80%;
    margin: 40px auto 0 auto;
  }
  .signature-line {
    border-top: 1px solid #272727;
    width: 200px;
    padding-top: 5px;
    font-size: 14px;
    text-align: center;
  }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="logo">SkillKwiz</div>
      <div class="logo-sub">How much do you know?</div>
    </div>
    <div class="report-title">Assessment Report</div>
  </div>
  <div class="container">
    <div class="candidate-info">
      <div class="info-item"><span class="info-label">Candidate Name:</span> K. Pradeep Kishor</div>
      <div class="info-item"><span class="info-label">Job Family:</span> Software Development</div>
      <div class="info-item"><span class="info-label">Assessment Date:</span> June 26, 2026</div>
      <div class="info-item"><span class="info-label">Location:</span> Bangalore Secure Center</div>
      <div class="info-item"><span class="info-label">Verification ID:</span> SK-2026-8941</div>
      <div class="info-item"><span class="info-label">Status:</span> Authenticated & Verified</div>
    </div>
    
    <div class="score-section">
      <div class="score-box">
        <div class="score-num">85%</div>
        <div class="score-label">Overall Percentile Score</div>
      </div>
      <div class="score-box" style="background-color: #f73e5d;">
        <div class="score-num">A+</div>
        <div class="score-label">Proficiency Grade</div>
      </div>
    </div>
    
    <h3 style="color: #00418d; border-bottom: 2px solid #335f92; padding-bottom: 5px;">Skills Proficiency Breakdown</h3>
    <table class="skills-table">
      <thead>
        <tr>
          <th>Skill Area</th>
          <th>Proficiency Level</th>
          <th>Score</th>
          <th>Percentile</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>C# Programming</td>
          <td>Advanced</td>
          <td>88/100</td>
          <td>
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <div class="bar-container" style="width: 70%; margin-right: 10px;"><div class="bar-fill" style="width: 88%;"></div></div>
              <span>88%</span>
            </div>
          </td>
        </tr>
        <tr>
          <td>Java Enterprise Development</td>
          <td>Advanced</td>
          <td>82/100</td>
          <td>
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <div class="bar-container" style="width: 70%; margin-right: 10px;"><div class="bar-fill" style="width: 82%;"></div></div>
              <span>82%</span>
            </div>
          </td>
        </tr>
        <tr>
          <td>SQL & Database Design</td>
          <td>Advanced</td>
          <td>85/100</td>
          <td>
            <div style="display: flex; align-items: center; justify-content: space-between;">
              <div class="bar-container" style="width: 70%; margin-right: 10px;"><div class="bar-fill" style="width: 85%;"></div></div>
              <span>85%</span>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
    
    <div class="auth-section">
      <div class="auth-title">
        <span class="auth-icon">✓</span> Candidate Identity Authentication Summary
      </div>
      <p style="margin: 0; font-size: 14px; line-height: 1.5;">
        The candidate was authenticated at our secure testing center in Bangalore using government-issued ID (Passport/National ID) and verified via biometric face matching. The assessment was proctored live, and secure browser controls were enforced. No violations or anomalies were recorded.
      </p>
    </div>
  </div>
  
  <div class="certificate-page">
    <div class="cert-title">SkillKwiz Certificate</div>
    <div class="cert-sub">of Skill Proficiency Completion</div>
    <div style="font-size: 16px; margin-bottom: 20px; text-align: center;">This is to certify that</div>
    <div class="cert-name">K. Pradeep Kishor</div>
    <div class="cert-text" style="text-align: center;">
      has successfully completed the authenticated skill assessment for <strong>Software Development</strong> with an overall percentile score of <strong>85%</strong>. The assessment was conducted in a secure proctored environment on June 26, 2026.
    </div>
    <div class="cert-footer">
      <div class="signature-line">
        <strong>Venugopal B A</strong><br>CEO, SkillKwiz
      </div>
      <div class="signature-line">
        <strong>Authorized Signatory</strong><br>SkillKwiz Registrar
      </div>
    </div>
  </div>
</body>
</html>
`;

const upskillingGuideHtml = `
<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  body {
    font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
    color: #272727;
    margin: 0;
    padding: 0;
    -webkit-print-color-adjust: exact;
  }
  .header {
    background-color: #335f92;
    color: white;
    padding: 30px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  .logo {
    font-size: 28px;
    font-weight: bold;
    letter-spacing: 1px;
  }
  .logo-sub {
    font-size: 12px;
    font-weight: normal;
    opacity: 0.8;
  }
  .guide-title {
    font-size: 18px;
    text-align: right;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
  .container {
    padding: 40px;
  }
  .hero-card {
    background: linear-gradient(135deg, #335f92 0%, #00418d 100%);
    color: white;
    padding: 40px;
    border-radius: 12px;
    margin-bottom: 40px;
  }
  .hero-title {
    font-size: 32px;
    font-weight: bold;
    margin-top: 0;
    margin-bottom: 15px;
  }
  .hero-subtitle {
    font-size: 16px;
    opacity: 0.9;
    line-height: 1.6;
  }
  .section-title {
    color: #00418d;
    border-bottom: 2px solid #c3dfff;
    padding-bottom: 8px;
    margin-top: 30px;
  }
  p {
    font-size: 15px;
    line-height: 1.6;
    color: #444;
  }
  .skills-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-top: 20px;
  }
  .skill-card {
    border: 1px solid #d9d9d9;
    padding: 20px;
    border-radius: 8px;
    background-color: #fcfcfc;
  }
  .skill-title {
    font-weight: bold;
    color: #f73e5d;
    font-size: 16px;
    margin-bottom: 8px;
  }
  .footer {
    margin-top: 60px;
    border-top: 1px solid #d9d9d9;
    padding-top: 20px;
    text-align: center;
    font-size: 12px;
    color: #888;
  }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="logo">SkillKwiz</div>
      <div class="logo-sub">Mastering Knowledge & Growth</div>
    </div>
    <div class="guide-title">Upskilling Resource</div>
  </div>
  <div class="container">
    <div class="hero-card">
      <div class="hero-title">The Power of Upskilling in 2025</div>
      <div class="hero-subtitle">
        In a world of constant technological change, continuous learning is not just a benefit—it is a necessity. This guide provides a roadmap for professionals looking to expand their capabilities and stay competitive in the evolving job market.
      </div>
    </div>
    
    <h2 class="section-title">Why Upskilling Matters</h2>
    <p>
      As artificial intelligence, cloud infrastructure, and advanced data sciences redefine industries, the shelf life of technical skills has shortened significantly. Upskilling allows professionals to bridge the gap between their current capabilities and the emerging requirements of modern enterprises. 
    </p>
    <p>
      By actively engaging in learning pathways, you enhance your problem-solving capabilities, open new career paths, and increase your productivity and efficiency.
    </p>
    
    <h2 class="section-title">Key Areas of Skill Development</h2>
    <div class="skills-grid">
      <div class="skill-card">
        <div class="skill-title">1. Full-Stack Engineering</div>
        <div style="font-size: 14px; color: #555;">
          Mastering modern JavaScript/TypeScript runtimes (Next.js, Node.js) combined with object-oriented backends (C# .NET, Java Spring Boot).
        </div>
      </div>
      <div class="skill-card">
        <div class="skill-title">2. AI & Data Analytics</div>
        <div style="font-size: 14px; color: #555;">
          Understanding large language model integrations, relational databases (SQL Server, PostgreSQL), and basic data exploration concepts.
        </div>
      </div>
    </div>
    
    <div class="footer">
      Copyright &copy; 2026 SkillKwiz Assessment Solutions. All rights reserved.
    </div>
  </div>
</body>
</html>
`;

async function main() {
  console.log('Using Chrome executable:', executablePath);
  const browser = await puppeteer.launch({
    executablePath,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });

  const page = await browser.newPage();
  console.log('Puppeteer page initialized.');

  // Candidates list
  const candidates = [
    { name: 'K. Pradeep Kishor', id: 'SK-2026-8941' },
    { name: 'Manoj', id: 'SK-2026-8942' },
    { name: 'Kasiro', id: 'SK-2026-8943' },
    { name: 'Ravi', id: 'SK-2026-8944' }
  ];

  // 1. Generate specific candidate report PDFs
  for (const c of candidates) {
    console.log(`Rendering report PDF for ${c.name}...`);
    
    // Customize HTML for candidate
    const customizedHtml = candidateReportHtml
      .replace(/K\. Pradeep Kishor/g, c.name)
      .replace(/SK-2026-8941/g, c.id);

    await page.setContent(customizedHtml, { waitUntil: 'domcontentloaded' });
    const filename = `Report_${c.name.replace(/\s+/g, '_')}.pdf`;
    const reportPath = path.join(projectPublicDir, filename);
    await page.pdf({
      path: reportPath,
      format: 'A4',
      printBackground: true
    });
    console.log(`Saved customized report at: ${reportPath}`);
  }

  // Generate fallback dummy_report.pdf
  console.log('Rendering fallback dummy_report.pdf...');
  await page.setContent(candidateReportHtml, { waitUntil: 'domcontentloaded' });
  const fallbackPath = path.join(projectPublicDir, 'dummy_report.pdf');
  await page.pdf({
    path: fallbackPath,
    format: 'A4',
    printBackground: true
  });
  console.log('Saved fallback dummy_report.pdf at:', fallbackPath);

  // 2. Generate upskilling guide PDF
  console.log('Rendering upskilling guide PDF...');
  await page.setContent(upskillingGuideHtml, { waitUntil: 'domcontentloaded' });
  const dummyPath = path.join(projectPublicDir, 'dummy.pdf');
  await page.pdf({
    path: dummyPath,
    format: 'A4',
    printBackground: true
  });
  console.log('Saved branded dummy.pdf at:', dummyPath);

  await browser.close();
  console.log('PDF generation complete!');
}

main().catch(err => {
  console.error('Error generating PDFs:', err);
  process.exit(1);
});

