const github = 'https://github.com/dharunrajesh/';
const disciplines = {
  analytics: 'Data Analytics',
  engineering: 'Data Engineering',
  ai: 'AI Engineering',
  fullstack: 'Full Stack',
};
const projects = [
  {
    title: 'Floorline Ledger', type: 'fullstack', art: 'floorline',
    summary: 'A live commercial real estate workspace for tracking deals, leases, and underwriting scenarios.',
    stack: ['React', 'Vite', 'Supabase', 'GitHub Pages'],
    problem: 'Bring common commercial brokerage workflows into one public portfolio demo with linked records, live calculations, and persistent visitor submissions.',
    work: [
      'Built the React workspace for properties, leasing, relationships, assignments, deal stages, and underwriting.',
      'Added vacancy and price sensitivity, CSV export, and guest submissions through a restricted PostgreSQL function.',
      'Deployed the app with GitHub Actions and verified an anonymous save against Supabase from the hosted site.',
    ],
    repo: 'floorline-ledger', live: 'https://dharunrajesh.github.io/floorline-ledger/',
  },
  {
    title: 'Sales Quality Check Dashboard', type: 'analytics', art: 'sales',
    summary: 'A Power BI dashboard for delivered work, quality audits, and backlogs.',
    stack: ['Power BI', 'DAX', 'Excel'],
    problem: 'Review delivery volumes and quality-check results in the same reporting period.',
    work: [
      'Combined delivered work, audit counts, and backlog metrics in a Power BI report.',
      'Created variance measures and drill-through filters by segment and period.',
      'Packaged the original Power BI project and sample workbook alongside the report.',
    ],
    repo: 'sales-quality-check-dashboard-by-power-bi',
  },
  {
    title: 'GetYourGuide Review Pipeline', type: 'engineering',
    summary: 'A Python project that retrieves customer reviews and prepares structured CSV data.',
    stack: ['Python', 'Requests', 'Pandas', 'CSV'],
    problem: 'Turn customer reviews into structured rows that can be examined in analysis or used to build a text-classification dataset.',
    work: [
      'Built a command-line pipeline with CSV input and API-based retrieval.',
      'Used concurrent workers for collection and structured the results with Pandas.',
      'Kept the extraction workflow and its reproducible inputs visible in the source.',
    ],
    repo: 'getyourguide_review_crawler',
  },
  {
    title: 'Amazon Review Sentiment', type: 'ai',
    summary: 'A supervised NLP project comparing five classifiers on Amazon product reviews.',
    stack: ['Python', 'scikit-learn', 'Jupyter'],
    problem: 'Compare text-classification approaches on a labelled review dataset with a consistent train/test workflow.',
    work: [
      'Cleaned review text and prepared the dataset before training.',
      'Compared SVC, logistic regression, random forest, naive Bayes, and k-nearest neighbours.',
      'Used held-out predictions and confusion matrices to examine classification performance.',
    ],
    repo: 'sentiment-analysis',
  },
  {
    title: 'Power Consumption Analytics', type: 'analytics',
    summary: 'A Tableau workbook for exploring consumption patterns over time and across categories.',
    stack: ['Tableau', 'Excel'],
    problem: 'Make it easier to identify peak usage and investigate unusual periods in a power consumption dataset.',
    work: [
      'Prepared the spreadsheet data for time-series and category analysis.',
      'Designed a Tableau dashboard to compare usage across reporting periods.',
      'Used visual comparisons to investigate peaks and anomalies.',
    ],
    repo: 'power-consumption-dashboard-by-tableau',
  },
  {
    title: 'Sitemap-Driven Extraction', type: 'engineering',
    summary: 'A reusable extraction approach driven by sitemap discovery and JSON selector configuration.',
    stack: ['Python', 'Selenium', 'asyncio', 'PyQuery'],
    problem: 'Reduce the amount of source code that needs to change for each supported site.',
    work: [
      'Used sitemap inputs to discover pages and JSON to define fields and selectors.',
      'Used asynchronous execution and HTML parsing to run repeatable collection jobs.',
      'Designed configuration as the main onboarding surface for new datasets.',
    ],
  },
  {
    title: 'Real-Time Plate Recognition', type: 'ai',
    summary: 'A computer-vision prototype that detects licence plates and reads the extracted text.',
    stack: ['YOLO', 'OpenCV', 'OCR', 'Flask'],
    problem: 'Extract useful text from a moving-camera or video input in a small computer-vision prototype.',
    work: [
      'Combined object detection with image processing and optical character recognition.',
      'Created a Flask interface around the recognition pipeline.',
      'Kept the implementation and example outputs available in the project repository.',
    ],
    repo: 'License-Plate-Detection',
  },
  {
    title: 'Hotel Operations Agent', type: 'fullstack',
    summary: 'A Python service client that interprets events, checks room constraints, and takes API actions.',
    stack: ['Python', 'REST API', 'Requests'],
    problem: 'Automate repeatable checks for room assignment and changes in hotel operations.',
    work: [
      'Integrated booking, room, and action endpoints through a Python API client.',
      'Evaluated occupancy, cleanliness, and floor restrictions before selecting room options.',
      'Implemented an event loop for arrival and operational updates.',
    ],
    repo: 'hotel-agent',
  },
  {
    title: 'Customer Loan Analysis', type: 'analytics',
    summary: 'A MySQL project for querying loan records and documenting status rules.',
    stack: ['MySQL', 'SQL', 'Triggers'],
    problem: 'Organise sample loan records and explore how SQL rules can populate status remarks.',
    work: [
      'Defined relational tables for loan records and derived remarks.',
      'Used SQL queries and triggers to explore how sample status rules applied to the data.',
      'Documented the workflow and examples in a project presentation.',
    ],
    repo: 'customer-loan-analysis-by-mysql',
  },
];

function art(project) {
  if (project.art === 'floorline') {
    return '<div class="art floorline"><img src="./assets/floorline.jpg" width="1260" height="800" alt="" loading="lazy"></div>';
  }
  if (project.art === 'sales') {
    return '<div class="art sales"><img src="./assets/sales-quality.png" width="963" height="565" alt="Power BI quality-check dashboard preview" loading="lazy"></div>';
  }
  const content = {
    analytics: '<div class="analytics-bars"><i style="--bar:35%"></i><i style="--bar:68%"></i><i style="--bar:48%"></i><i style="--bar:85%"></i><i style="--bar:64%"></i></div>',
    engineering: '<div class="diagram"><span class="art-chip">Source</span><i></i><span class="art-chip">Transform</span><i></i><span class="art-chip">Dataset</span></div>',
    ai: '<div class="diagram"><span class="art-chip">Input</span><i></i><span class="art-chip">Model</span><i></i><span class="art-chip">Output</span></div>',
    fullstack: '<div class="diagram"><span class="art-chip">Events</span><i></i><span class="art-chip">Rules</span><i></i><span class="art-chip">API</span></div>',
  };
  return '<div class="art ' + (project.type === 'fullstack' ? 'engineering' : project.type) + '" aria-hidden="true">' + content[project.type] + '</div>';
}

// These strings are local portfolio content. No visitor input is rendered here.
const tags = project => '<ul class="tags">' + project.stack.map(item => '<li>' + item + '</li>').join('') + '</ul>';
const grid = document.querySelector('#projects');
grid.innerHTML = projects.map((project, index) => `
  <article class="project" data-type="${project.type}">
    ${art(project)}
    <div class="project-body">
      <p class="eyebrow">${disciplines[project.type]}</p>
      <h3>${project.title}</h3><p>${project.summary}</p>${tags(project)}
      <button type="button" data-project="${index}" aria-label="View ${project.title} case study">View case study</button>
    </div>
  </article>
`).join('');

const filterButtons = [...document.querySelectorAll('[data-filter]')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let visible = 0;
  for (const card of grid.children) {
    card.hidden = button.dataset.filter !== 'all' && button.dataset.filter !== card.dataset.type;
    if (!card.hidden) visible++;
  }
  document.querySelector('#work-results').textContent = visible + ' projects shown.';
}));

const dialog = document.querySelector('#case');
grid.addEventListener('click', event => {
  const button = event.target.closest('[data-project]');
  if (!button) return;
  const project = projects[Number(button.dataset.project)];
  document.querySelector('#case-category').textContent = disciplines[project.type];
  document.querySelector('#case-body').innerHTML = `
    <h2 id="case-title">${project.title}</h2><p>${project.problem}</p>${tags(project)}
    <h3>Implementation</h3><ul>${project.work.map(item => '<li>' + item + '</li>').join('')}</ul>
    <div class="case-actions">
      ${project.live ? '<a class="button primary" href="' + project.live + '">Open live app</a>' : ''}
      ${project.repo ? '<a class="button secondary" href="' + github + project.repo + '">View source on GitHub</a>' : ''}
    </div>`;
  dialog.showModal();
});
document.querySelector('#close-case').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
