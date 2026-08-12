// Images carry the crop geometry from Figma. `aspect` is the visible frame's
// ratio; `crop` scales/offsets the bitmap inside it (percentages straight from
// the Figma pattern transform). Without `crop` the image is centre-cropped.
function renderImage(img) {
  const src = typeof img === 'string' ? img : img.src;
  const aspect = (typeof img === 'object' && img.aspect) || null;
  const crop = (typeof img === 'object' && img.crop) || null;
  const radius = (typeof img === 'object' && img.radius) || null;
  const span = (typeof img === 'object' && img.span) || null;

  const frameStyle = [
    aspect ? `aspect-ratio:${aspect}` : '',
    radius ? `border-radius:${radius}px` : '',
    span ? `grid-column:span ${span}` : ''
  ].filter(Boolean).join(';');

  const imgStyle = crop
    ? `width:${crop.w};height:${crop.h};left:${crop.left};top:${crop.top}`
    : 'width:100%;height:100%;left:0;top:0;object-fit:cover';

  return `<div class="fig-img" style="${frameStyle}"><img src="${src}" alt="" loading="lazy" style="${imgStyle}"></div>`;
}

function renderImageGrid(spec) {
  const gridStyle = [
    spec.colRatio
      ? `grid-template-columns:${spec.colRatio}`
      : `--img-cols:${spec.cols || 1}`,
    spec.gap ? `gap:${spec.gap}` : ''
  ].filter(Boolean).join(';');

  return `<div class="timeline-figure-images" style="${gridStyle}">${spec.images.map(renderImage).join('')}</div>`;
}

function renderCollage(figure) {
  const items = figure.collage.map((item) => {
    const style = [
      `left:${item.left}`,
      `top:${item.top}`,
      `width:${item.width}`,
      `height:${item.height}`,
      item.rotate ? `transform:rotate(${item.rotate})` : ''
    ].filter(Boolean).join(';');
    const cls = item.plain ? 'collage-item collage-item--plain' : 'collage-item';
    return `<div class="${cls}" style="${style}"><img src="${item.src}" alt="" loading="lazy"></div>`;
  }).join('');
  return `<div class="timeline-collage" style="aspect-ratio:${figure.collageAspect}">${items}</div>`;
}

function renderFigure(figure) {
  const layout = figure.layout || 'below';

  // A row of independent columns, each holding its own images and/or caption.
  if (layout === 'row') {
    const inner = figure.columns.map((col) => {
      const colImages = col.images ? renderImageGrid(col) : '';
      const colCaption = col.caption ? `<figcaption>${col.caption}</figcaption>` : '';
      const order = col.captionFirst ? colCaption + colImages : colImages + colCaption;
      return `<div class="fig-col">${order}</div>`;
    }).join('');
    return `<figure class="timeline-figure timeline-figure--row" style="--fig-ratio:${figure.ratio};--fig-gap:${figure.gap || '24px'}">${inner}</figure>`;
  }

  const imagesHtml = figure.collage ? renderCollage(figure) : renderImageGrid(figure);

  const captionHtml = figure.caption
    ? `<figcaption>${figure.caption}</figcaption>`
    : '';

  if (layout === 'caption-left' || layout === 'caption-right') {
    const ratio = figure.ratio || (layout === 'caption-left' ? '1fr 3fr' : '3fr 1fr');
    const inner = layout === 'caption-left'
      ? captionHtml + imagesHtml
      : imagesHtml + captionHtml;
    return `<figure class="timeline-figure timeline-figure--split" style="--fig-ratio:${ratio}">${inner}</figure>`;
  }

  const inner = layout === 'above' ? captionHtml + imagesHtml : imagesHtml + captionHtml;
  return `<figure class="timeline-figure">${inner}</figure>`;
}

const timelinePhases = [
  {
    id: 0,
    number: 'Intro',
    date: '06/25 to 02/26',
    title: '25 Years of Wikipedia and Birthday mode / Easter eggs',
    description: [
      'Both projects were scoped and planned in tandem as we needed to work within the broader Communications plan for the 25th Birthday Celebrations and as we hoped to share as many resources as possible across the two projects.',
      '<strong>The two projects represented in this timeline are:</strong>',
      '<u>Birthday mode / Easter eggs:</u><br>The only On-Wiki intervention, a community configurable &lsquo;reading mode&rsquo; featuring &lsquo;Easter Eggs&rsquo; of a community sourced birthday mascot.',
      '<u>25 Years of Wikipedia:</u><br>A time capsule themed microsite telling the story of Wikipedia along with an interactive quiz.'
    ],
    figures: []
  },
  {
    id: 1,
    number: '01',
    date: 'June - July 2025',
    title: 'Brainstorming and Concepting',
    description: [
      'The goal of this phase was to align <strong>quickly</strong> internally, across the various departments and teams that would take on these two projects.',
      'We needed to be sure that we had a good understanding of the problem space, sufficient scoping by engineering and stakeholder approval before we opened the projects up for community consultation and feedback.'
    ],
    figures: [
      {
        layout: 'below',
        images: [{ src: 'assets/timeline/p01-fig1.png', aspect: '660/272' }],
        caption: 'FIG 1: We started with the widest possible brainstorm sessions, including interested practitioners from across the org to share their ideas and expertise. After each session I worked with the core team to distill the ideas generated and to narrow our possibility space. I also collaborated with principal engineers to ensure the technical feasibility of ideas before moving them on to the next round.'
      },
      {
        layout: 'caption-right',
        ratio: '3fr 1fr',
        images: [{ src: 'assets/timeline/p01-fig2.png', aspect: '475/434' }],
        caption: 'FIG 2: Based on the brainstorm outcomes I drafted example concepts for both projects along with sets of guardrails based on technical limitations and community norms. These artifacts were used for discussions and sign-off with stakeholders across the org, allowing the projects to move onto the next stages.'
      }
    ]
  },
  {
    id: 2,
    number: '02',
    date: 'Aug - Sept 2025',
    title: 'Community outreach + story development',
    description: [
      'The two core deliverables of this project branched significantly at this phase, due to the levels of permissions and community consultation required for each sub-project.',
      'For the on-Wiki intervention we invested heavily in community consultation as the ability to publish our finished project required approval from each Wikipedia language community (there are 305+ wikis, with English (EN) as the largest).',
      'For the off-Wiki component, our focus was less on community permissions and instead focused on ensuring that we represented the story of Wikipedia and its communities with a global perspective that would feel true to all of our movement.'
    ],
    figures: [
      {
        layout: 'caption-right',
        ratio: '2fr 1fr',
        images: [{ src: 'assets/timeline/p02-fig1.png', aspect: '537/717' }],
        caption: 'FIG 1: After narrowing concepts for the on-Wiki intervention, I created a poster and designed a workshop session for my colleague who was attending Wikimania (Wikipedia’s yearly community conference) to bring with him. The poster was displayed in a gathering space at the conference and community members were invited to add post-it notes with thoughts, provocations, ideas and concerns. We learned that granular control of the feature by the community was a must have and that there was a lot of enthusiasm for something reader focused and joyful, even within our English Wikipedia community. Through this intervention we were able to narrow down our focus and approach for the on-wiki intervention which eventually became ‘birthday mode’ featuring a community sourced birthday mascot called ‘Baby Globe.’ We used the workshop as a template for our community consultations throughout the project.'
      },
      {
        layout: 'caption-left',
        ratio: '1fr 4fr',
        cols: 3,
        gap: '13px 15px',
        images: [
          { src: 'assets/timeline/p02-fig2-a.png', aspect: '3052/1718' },
          { src: 'assets/timeline/p02-fig2-b.png', aspect: '3050/1718' },
          { src: 'assets/timeline/p02-fig2-c.png', aspect: '3044/1712' },
          { src: 'assets/timeline/p02-fig2-d.png', aspect: '3046/1722' },
          { src: 'assets/timeline/p02-fig2-e.png', aspect: '3044/1702' },
          { src: 'assets/timeline/p02-fig2-f.png', aspect: '3048/1718' }
        ],
        caption: 'FIG 2: For the on-Wiki project which would eventually evolve into being the 25 Years of Wikipedia Microsite we landed on the concept of a portal or time capsule of Wikipedia’s past as well as an interactive element (an ‘old school personality quiz’) which would give visitors a peek into possible futures for Wikipedia. These concepts were ones I distilled from the earlier phase. My colleagues in Comms set out to collaborate with different types of Wikipedians (artists, children in the movement, futurists) to create these possible futures, as well as the narrative copy for the site.'
      }
    ]
  },
  {
    id: 3,
    number: '03',
    date: 'October 2025',
    title: 'Wireframes and mascot development',
    description: [
      'By this stage we had a clear understanding of the parameters of each project and had sign-off approval from stakeholders to move forward into more detailed planning and design work which would enable us to build and test with prototypes.',
      'I attended WikiCon North America (Wikipedia’s biggest regional conference) to collaborate with the community on both projects &mdash; sharing wireframes, discussing ideas and soliciting feedback especially on the mascot design on behalf of the 3 person ‘mini studio’ who was developing Baby Globe.',
      'I provided the UX design support for both projects at this stage and provided technical guidance, UX support, accessibility review and community best practices for the team working on mascot design.'
    ],
    figures: [
      {
        // Figma keeps FIG 1's caption, the two portal mockups and FIG 2 on a
        // single row (frame 834x319), which is what keeps this tab compact.
        layout: 'row',
        // The mockups stack, which lets FIG 1's caption take a wider column —
        // that caption was the tallest thing in this tab.
        ratio: '300fr 120fr 380fr',
        gap: '34px',
        columns: [
          {
            caption: 'FIG 1: As we anticipated that the feature would need to be ‘opt in’ per reader, and would likely not be turned initially on most Wikis, I designed and wrote translatable copy for a ‘sneak peek’ version of the Portal Page (wikipedia.org) to encourage readers to pre-opt in or sign-up for a newsletter when the feature went live. We also planned to celebrate on the Portal Site through the launch as approximately 15 million people a day visit this page.'
          },
          {
            cols: 1,
            gap: '17px',
            images: [
              { src: 'assets/timeline/p03-fig1-mobile.png', aspect: '137.318/319' },
              { src: 'assets/timeline/p03-fig1-mobile-tap.png', aspect: '137.318/319' }
            ]
          },
          {
            images: [{ src: 'assets/timeline/p03-fig2.png', aspect: '379.509/228' }],
            caption: 'FIG 2: After consultation with community members and feasibility checks with engineers I narrowed down on utilizing the ‘appearance setting’ menu as the space where readers could enable the feature. In order to ensure that the feature would be fully editable by the communities, engineers started exploring how we could utilize the existing ‘community configurations’ feature for this project.'
          }
        ]
      },
      {
        // FIG 3 and FIG 4 share one 834x319 row in Figma: images, caption,
        // images, caption.
        layout: 'row',
        ratio: '231.5fr 170fr 300fr',
        gap: '18px',
        columns: [
          {
            colRatio: '98.673fr 124.716fr',
            gap: '9.3px 8.1px',
            images: [
              {
                src: 'assets/timeline/p03-fig3-a.png',
                aspect: '98.673/155.142',
                crop: { w: '117.64%', h: '100%', left: '-3.85%', top: '0%' }
              },
              {
                src: 'assets/timeline/p03-fig3-b.png',
                aspect: '124.716/155.142',
                crop: { w: '185.38%', h: '100%', left: '-20.6%', top: '0.06%' }
              },
              { src: 'assets/timeline/p03-fig3-c.png', aspect: '231.491/154.561', span: 2 }
            ]
          },
          {
            caption: 'FIG 3: At WikiCon North America I connected with attendees through tabling activities, lunch table conversations and a lightning talk. Through these interactions I was able to increase awareness about the projects and solicit feedback. All images from WikiCon NA are by <a href="https://commons.wikimedia.org/wiki/User:Hari_Adivarekar" target="_blank" rel="noopener">User:Hari Adivarekar</a> on Wikimedia Commons.'
          },
          {
            cols: 2,
            gap: '8.3px',
            images: [
              { src: 'assets/timeline/p03-fig4-a.png', aspect: '185.824/215.939' },
              { src: 'assets/timeline/p03-fig4-b.png', aspect: '185.824/94.757' }
            ],
            caption: 'FIG 4: Along with 4 of my colleagues in the Communications Department, I co-hosted a Discord session with English Wikipedians about both projects. Through this Discord session we received valuable feedback utilized to refine the plushie version of the mascot and sense checked our narrative story and visual design for the microsite. The conversation was productive with lots of positive feedback and enthusiasm for both projects -- something we were concerned about as active EN Wikipedia editors can often be highly critical of investment in non-editing related projects by the WMF.'
          }
        ]
      },
      {
        layout: 'caption-left',
        ratio: '1fr 2fr',
        collageAspect: '514.003/354.604',
        collage: [
          {
            src: 'assets/timeline/p03-fig5-bootup.png',
            left: '0%', top: '0%', width: '93.00%', height: '87.70%'
          },
          {
            src: 'assets/timeline/p03-fig5-screenshot.png',
            left: '25.10%', top: '39.09%', width: '74.90%', height: '60.91%'
          },
          {
            src: 'assets/timeline/p03-fig5-arrow.svg',
            left: '56.36%', top: '16.07%', width: '26.73%', height: '31.79%',
            rotate: '31.84deg', plain: true
          }
        ],
        caption: 'FIG 5: Once the narrative was set I built a deck of ‘storyboards’ with sketches, working copy, rich media and transitions. Once these were approved I used them to build out medium fidelity mock-ups and wireframes of the site, which were shared with community members at in-person and online events for feedback.'
      }
    ]
  },
  {
    id: 4,
    number: '04',
    date: 'November 2025',
    title: 'Translation, community configuration and testing',
    description: [
      'The focus for the month of November was on testing coded prototypes of the designs to ensure they followed accessibility best practices as well as to translate the microsite into the 7 supported languages.',
      'For the Birthday mode project additional design work for community configuration also kicked off. We also learned of some new technical difficulties that changed the original user experience of the feature &mdash; instead of a static (neutral) image of baby globe appearing on all articles a looping animation of the mascot would have to be shown, leading to further UX changes and additional testing.'
    ],
    figures: [
      {
        layout: 'caption-left',
        ratio: '1fr 3fr',
        colRatio: '134.218fr 447.655fr',
        gap: '16.6px',
        images: [
          { src: 'assets/timeline/p04-fig1-19.png', aspect: '134.218/290.976' },
          { src: 'assets/timeline/p04-fig1-languages.png', aspect: '447.655/290.976' }
        ],
        caption: 'FIG 1: Although projects on Product and Tech generally utilize ‘Translate Wiki’ for UI copy, for this project we contracted directly with translators in each of the seven campaign languages to ensure continuity across the entire experience. After receiving the translations I spot checked line height and sizing in Figma and shared the mock-ups with translators to ensure padding and spacing was appropriate for each language.'
      },
      {
        layout: 'caption-left',
        ratio: '1fr 3fr',
        images: [{ src: 'assets/timeline/p04-fig2.png', aspect: '3148/1852' }],
        caption: 'FIG 2: I worked with engineers and community members to design the configuration options for the Birthday mode / Easter Eggs feature. This project was built off of an existing tool called ‘community configurations’ which enables Wikipedia Administrators to modify and define specific parameters for all readers on an individual Wiki. With this tool, our hope was that Wikipedia’s would feel confident enabling the feature and modifying it (within the parameters outlined in the configuration settings) so that the experience best matched their community’s expectations and norms.'
      },
      {
        layout: 'caption-left',
        ratio: '1fr 3fr',
        collageAspect: '597.75/381',
        collage: [
          {
            src: 'assets/timeline/p04-fig3-a.png',
            left: '0%', top: '32.80%', width: '44.82%', height: '67.20%'
          },
          {
            src: 'assets/timeline/p04-fig3-b.png',
            left: '35.37%', top: '0%', width: '64.63%', height: '71.96%'
          }
        ],
        caption: 'FIG 3: For Birthday mode the Web team let us know that we were going to have to simplify the UI and reduce the number of pages where different versions of Baby Globe could appear (Easter eggs) down to 2,500 articles. These changes meant that we would no longer gate animation on a tap through which highlighted concerns for potential issues for people with motion sensitivity. I created three prototypes with our available options and set up an unmoderated test to be run with 15 participants with motion sensitivity who were recruited for the task. While I was able to set the tests up, I came down with pneumonia, so I was very grateful when the Web Experience designer could step in to analyze the test and create a set of recommendations.'
      }
    ]
  },
  {
    id: 5,
    number: '05',
    date: 'Dec - Jan 2026',
    title: 'Implementation and community co-creation',
    description: [
      'With the Birthday celebration fast approaching we focused entirely on implementation for both projects.',
      'Development of the 25 Years of Wikipedia microsite was generally straight forward and we expected to launch the site in conjunction with the Birthday (Jan 15).',
      'For Birthday mode / Easter eggs we faced a variety of complications highlighted later in the process than we had hoped. As sometimes happens, scoping and estimation can provide some forecasting, but implementation will inevitably bring to light any potential complications.',
      'One of these complications was the need to hand-pick every article that the mascot would appear on, creating another opportunity for community collaboration.'
    ],
    figures: [
      {
        layout: 'caption-left',
        ratio: '1fr 4fr',
        images: [{ src: 'assets/timeline/p05-fig1.png', aspect: '1706/1836' }],
        caption: 'FIG 1: I worked closely with the contract engineer through rounds of usability testing and internal review by stakeholders in the communication department to update designs and make them available for implementation. As the site utilized full bleed imagery and experiences, I focused testing on different screen sizes to ensure that it was navigable and rendered as intended on a variety of devices and on different connection levels. It was great to be able to pair with the engineer to quickly agree to strategies and trade-offs that kept the project on time while ensuring we shipped the best experience we could.'
      },
      {
        layout: 'caption-left',
        ratio: '1fr 4fr',
        images: [{ src: 'assets/timeline/p05-fig2.png', aspect: '1938/1186' }],
        caption: 'FIG 2: While I had initial designed the feature to utilize SPARQL queries (supported by Wikidata) to assign ‘Easter eggs’ in a language agnostic fashion, engineers highlighted deep into implementation that this would cause performance issues. Thankfully our stakeholders approved a delay in shipping the feature which allowed us to pivot to utilizing handpicked QIDs (Wikidata items representing article topics) instead. The task of handpicking 2500 article topics was a labor of love, and we were grateful for the support provided by a handful of dedicated editors.'
      }
    ]
  },
  {
    id: 6,
    number: '06',
    date: 'Feb 2026 +',
    title: 'Release, measurement and sunsetting',
    description: [
      'Towards the end of implementation I worked with analysts within product and tech to ensure that we could capture helpful measurement data while upholding the WMF’s commitment to user privacy along side my colleagues in the Communications department who tracked additional metrics within their own department.',
      'Although we delayed release of ‘Birthday mode’ on Wikipedia by a month, we were able to release both the teaser phase of Birthday mode and the 25 Years of Wikipedia Microsite for Wikipedia’s 25th birthday on January 15, 2026.',
      'Both projects were generally well received by the community and performed well on social media, in fundraising emails and on the larger birthday site.',
      'While 25 Years of Wikipedia is still live and will stay up as an artifact from the birthday, Birthday mode was sunset on April 6 as promised (although there were a number of requests to keep the mode available).'
    ],
    figures: [
      {
        layout: 'below',
        images: [{ src: 'assets/timeline/p06-fig1.png', aspect: '2634/994' }],
        caption: 'FIG 1: One of the most rewarding parts of 25 Years of Wikipedia was working with Sharon Park, illustrator Tommy Bretnall and the in-house Communications department at the Foundation to design and develop the interactive quiz portion of the site. The initial idea for the interactive quiz came from a thought shared in our early brainstorms that the time capsule should reflect something back about visitors to themselves, so they can see themselves as a part of Wikipedia’s story. Building off of that idea I suggested an ‘old school’ internet personality quiz to play on the Y2K nostalgia we built portions of the site around. The quiz also enabled us to invite visitors to look forward and not just dwell on the history of Wikipedia, as the quiz was themed around which ‘Wikipedia of the future’ readers belonged to.'
      },
      {
        layout: 'below',
        images: [{
          src: 'assets/timeline/p06-fig2.png',
          aspect: '626/277',
          crop: { w: '104.74%', h: '100.03%', left: '-2.99%', top: '-0.03%' }
        }],
        caption: 'FIG 2: Birthday mode was enabled by 27 language Wikipedias including English Wikipedia, with most communities defaulting to setting the mode to ‘on’ for all readers. Baby Globe appeared as a playful Easter egg on 2,500 articles in all of the languages that opted in and even more visitors around the world (regardless of language) were able to play with Baby Globe on Wikipedia.org (where they played ‘welcome’ messages recorded by editors from around the world in dozens of languages).'
      }
    ]
  }
];

let activeTimelinePhase = 0;

function renderTimelinePhase(id) {
  const phase = timelinePhases.find((p) => p.id === id);
  if (!phase) return;

  const panel = document.getElementById('timeline-panel');
  if (!panel) return;

  activeTimelinePhase = id;

  const descriptionHtml = phase.description.map((para) => `<p>${para}</p>`).join('');

  const hasFigures = phase.figures.length > 0;
  const figuresHtml = phase.figures.map(renderFigure).join('');

  // The Intro state has no figures, so its text runs the full width.
  panel.classList.toggle('timeline-panel--text-only', !hasFigures);

  panel.innerHTML = `
    <div class="timeline-detail">
      <p class="timeline-number">${phase.number}</p>
      <p class="timeline-date">${phase.date}</p>
      <h3 class="timeline-title">${phase.title}</h3>
      <div class="timeline-description">${descriptionHtml}</div>
    </div>
    ${hasFigures ? `<div class="timeline-figures">${figuresHtml}</div>` : ''}
  `;

  document.querySelectorAll('#timeline .timeline-tab').forEach((tab) => {
    const isActive = Number(tab.dataset.phase) === id;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
}

document.querySelectorAll('#timeline .timeline-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    renderTimelinePhase(Number(tab.dataset.phase));
  });
});

if (document.getElementById('timeline-panel')) {
  renderTimelinePhase(0);
}

const followupData = {
  apps: {
    title: 'Apps',
    date: 'May - July 2025',
    subtitle: 'Reading challenge widget',
    description: [
      'As a part of the first ever product marketing campaign at the WMF the Communications department dedicated from May thru July to promoting Wikipedia’s native apps.',
      'With the predicted influx of traffic the apps teams wanted to create a time-limited event that could be promoted and serve as a learning opportunity to test some of the teams hypotheses around reader retention.',
      'I supported this work by designing the feature for Android and iOS and providing design review and support on the social media posts.',
      'The challenge proved all of the team’s hypotheses:'
    ],
    listItems: [
      '<strong>motivated daily usage of the app:</strong> there was a substantial increase in daily reading for those who installed the widget compared to their previous behavior (12% and 23% increases in 2-day retention)',
      '<strong>drove account creation:</strong> 46K new accounts created to participate in the challenge, 64% of all new app accounts came through the challenge'
    ],
    figures: [
      {
        layout: 'above',
        images: [{
          src: 'assets/followup/apps-fig1-flow.png',
          aspect: '625/316.08',
          crop: { w: '122.13%', h: '99.97%', left: '-19.77%', top: '0%' }
        }],
        caption: 'FIG 1: The Reading Challenge on both of the apps was designed to work exclusively utilizing in-app alerts and homescreen widgets to keep engineering requirements minimal. The challenge was designed to focus on positive reinforcement only (not mechanics that emphasized negative emotions).'
      },
      {
        layout: 'caption-left',
        ratio: '1fr 2fr',
        cols: 2,
        gap: '15px',
        images: [
          {
            src: 'assets/followup/apps-fig2-a.png',
            aspect: '203/268', radius: 9,
            crop: { w: '108.37%', h: '104.48%', left: '-2.96%', top: '-2.99%' }
          },
          {
            src: 'assets/followup/apps-fig2-b.png',
            aspect: '204.654/272.873', radius: 9,
            crop: { w: '108.46%', h: '107.09%', left: '-5.47%', top: '-2.61%' }
          }
        ],
        caption: 'FIG 2: As a part of the WMF’s first ever product marketing campaign, the Communications department created a multi-channel campaign to promote the apps. This campaign included on-Wiki marketing (central notice banners), Paid media, Social media and Earned media. Overall the campaign was deemed a success with 800,000 new installs of the Wikipedia app and 22,000,000 visits to the app store landing pages.'
      }
    ]
  },
  babyglobe: {
    title: 'Baby Globe',
    date: 'On going',
    subtitle: 'Graduating from a birthday mascot',
    description: [
      'Baby Globe’s popularity and adoption by the Wikipedia Community (and beyond) began shortly after Birthday mode launched.',
      'While initially they were planned to be a ‘birthday mascot’ their popularity has led to the creation of a birthday globe suit that was debuted at Wikimania 2026 in Paris, increased presence on Wikipedia’s social media platforms and planned integration into the 2026 Year in Review.',
      'Wikimedians (community members) have also celebrated their love of Baby Globe by creating crochet patterns, hosting Baby Globe parties in Bolivia and beyond.'
    ],
    listItems: [],
    figures: [
      {
        layout: 'below',
        cols: 3,
        gap: '37px',
        images: [
          {
            src: 'assets/followup/babyglobe-1-aardbolletjie.png',
            aspect: '172/227.347', radius: 9,
            crop: { w: '106.93%', h: '106.37%', left: '-2.48%', top: '-3.75%' }
          },
          {
            src: 'assets/followup/babyglobe-2-help-internet.png',
            aspect: '172/228.198', radius: 9,
            crop: { w: '108.91%', h: '104.85%', left: '-4.95%', top: '-2.61%' }
          },
          {
            src: 'assets/followup/babyglobe-3-snow.png',
            aspect: '172/228.198', radius: 9,
            crop: { w: '106.44%', h: '105.97%', left: '-2.97%', top: '-2.99%' }
          },
          {
            src: 'assets/followup/babyglobe-4-wikimania.jpg',
            aspect: '172/229',
            crop: { w: '100%', h: '100.14%', left: '0%', top: '-0.07%' }
          },
          {
            src: 'assets/followup/babyglobe-5-stickers.jpg',
            aspect: '341/228', span: 2,
            crop: { w: '100.28%', h: '100%', left: '-0.14%', top: '0%' }
          }
        ],
        caption: ''
      },
      {
        layout: 'below',
        images: [{ src: 'assets/followup/babyglobe-6-pinata.jpg', aspect: '590/393' }],
        caption: ''
      }
    ]
  },
  annualplan: {
    title: 'Annual plan',
    date: 'FY2627',
    subtitle: 'Making space for experimentation',
    description: [
      'This project fit inside of an experimental portion of the WMF’s annual planned called ‘PES 1.3’ (product engineering support). The goal of this area was to ‘achiev[e] impact quickly through increasing efficiencies across teams and departments.’ After two successful Annual Plans in this space, the area was retired and our approach to annual planning shifted to both facilitate and normalize more cross-team and cross-departmental planning. Additionally a new area of the annual plan joint owned by Product & Tech and Communications was created to ensure experimental work of this kind would continue.',
      'The results of both projects also directly impacted planning for the 2026 Year in Review on web and apps. The review will build off of the successes of Baby Globe and the interactive quiz to make Year in Review more interactive.'
    ],
    listItems: [],
    figures: []
  }
};

let activeFollowupKey = 'apps';

function renderFollowup(key) {
  const data = followupData[key];
  if (!data) return;

  const panel = document.getElementById('followup-panel');
  if (!panel) return;

  activeFollowupKey = key;

  const descriptionHtml = data.description.map((para) => `<p>${para}</p>`).join('');
  const listHtml = data.listItems.length
    ? `<ul class="timeline-list">${data.listItems.map((item) => `<li>${item}</li>`).join('')}</ul>`
    : '';

  const hasFigures = data.figures.length > 0;
  const figuresHtml = data.figures.map(renderFigure).join('');

  // With no figures there is nothing to divide off, so the text column takes
  // the full width instead of leaving an empty bordered column.
  panel.classList.toggle('timeline-panel--text-only', !hasFigures);

  panel.innerHTML = `
    <div class="timeline-detail">
      <h3 class="followup-heading">${data.title}</h3>
      <p class="timeline-date">${data.date}</p>
      ${data.subtitle ? `<p class="timeline-title">${data.subtitle}</p>` : ''}
      <div class="timeline-description">${descriptionHtml}${listHtml}</div>
    </div>
    ${hasFigures ? `<div class="timeline-figures">${figuresHtml}</div>` : ''}
  `;

  document.querySelectorAll('#followup-tabs .timeline-tab').forEach((tab) => {
    const isActive = tab.dataset.followup === key;
    tab.classList.toggle('is-active', isActive);
    tab.setAttribute('aria-selected', isActive ? 'true' : 'false');
  });
}

document.querySelectorAll('#followup-tabs .timeline-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    renderFollowup(tab.dataset.followup);
  });
});

if (document.getElementById('followup-panel')) {
  renderFollowup('apps');
}

// Hold each tabbed section at the height of its tallest state so the page
// doesn't jump when tabbing. Every image declares an aspect ratio, so each
// state's height is known without waiting for the bitmaps to load.
const TABBED_DESKTOP_MIN_WIDTH = 901;

function equalizePanelHeight(panelId, keys, render, getActive) {
  const panel = document.getElementById(panelId);
  if (!panel) return;

  panel.style.minHeight = '';

  // Below the breakpoint the columns stack, so a shared height would only
  // add dead space.
  if (window.innerWidth < TABBED_DESKTOP_MIN_WIDTH) return;

  const restore = getActive();
  let tallest = 0;

  keys.forEach((key) => {
    render(key);
    tallest = Math.max(tallest, panel.scrollHeight);
  });

  render(restore);
  panel.style.minHeight = `${tallest}px`;
}

function equalizeTabbedSections() {
  equalizePanelHeight(
    'timeline-panel',
    timelinePhases.map((phase) => phase.id),
    renderTimelinePhase,
    () => activeTimelinePhase
  );
  equalizePanelHeight(
    'followup-panel',
    Object.keys(followupData),
    renderFollowup,
    () => activeFollowupKey
  );
}

function debounce(fn, wait) {
  let timer;
  return () => {
    clearTimeout(timer);
    timer = setTimeout(fn, wait);
  };
}

// Measure once webfonts are applied, otherwise the text blocks are sized with
// fallback metrics and the result comes out short.
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(equalizeTabbedSections);
} else {
  equalizeTabbedSections();
}

window.addEventListener('load', equalizeTabbedSections);
window.addEventListener('resize', debounce(equalizeTabbedSections, 150));
