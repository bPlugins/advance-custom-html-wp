import icon from '../images/icon-128x128.png';
import thumbnail from '../images/advance-custom-html.png';

const slug = 'advance-custom-html';

export const dashboardInfo = (info) => {
  const { version, adminUrl = '' } = info;

  return {
    name: 'Advance Custom HTML',
    displayName: 'Advance Custom HTML - Add HTML, CSS and JavaScript with Live Preview',
    description: "Advance Custom HTML lets you add your own HTML, CSS and JavaScript to WordPress posts and pages. The code editor in the block has syntax highlighting, themes and a live preview with a draggable panel.",
    slug,
    version,
    adminUrl,
    displayOurPlugins: true,
    media: {
      logo: icon,
      thumbnail,
    },
    pages: {
      org: `https://wordpress.org/plugins/${slug}/`,
      landing: `https://bplugins.com/products/${slug}/`,
      // docs: `https://bplugins.com/docs/${slug}/`,
      pricing: `https://bplugins.com/products/${slug}/pricing`,
    },
    freemius: {
      product_id: 16894,
      plan_id: 28164,
      public_key: 'pk_e99f567863d84a62f963ac66aeb42',
    },
    changelogs: [
      {
        version: "2.1.4 - 28 December 2026",
        type: 'update',
        list: [
          "Remove: The Black Friday deal page, the offer card and the Plugins-page deal link (the sale has ended).",
          "Update: Corrected the free and Pro feature lists.",
          "Update: Tested with WordPress 7.2.",
          "Update: This page ships its plans, prices and pictures, so it loads nothing from other sites.",
          "Update: The editor styles now affect only this block and its settings.",
          "Update: Pages with the block load less JavaScript: an unused script and React are gone.",
          "Fix: Style values are checked before they are printed in the editor.",
          "Fix: When both the free and Pro versions are active, Pro runs and your blocks stay on the page.",
          "Fix: Deleting the Pro version no longer stops with an error or switches the free version off.",
          "Fix: PHP warning after skipping the opt-in."
        ],
      },
      {
        version: "2.1.3 - 2 December 2026",
        type: 'new',
        list: [
          "New: Black Friday deal page under Tools (free sites only, while the sale runs) with live sale prices, a countdown and checkout with the coupon applied.",
          "Update: The dashboard offer card and the Plugins-page link now open the deal page; the sale runs until 7 December 2026."
        ],
      },
      {
        version: "2.1.2 - 17 November 2026",
        type: 'new',
        list: [
          "Added: Black Friday & Cyber Monday seasonal campaign banner with special upgrade offers."
        ],
      },
      {
        version: "2.1.1 - 5 July 2026",
        type: 'update',
        list: [
          "Update: Updated modern dashboard layout and style."
        ],
      },
      {
        version: "2.1.0 - 4 June 2026",
        type: 'new',
        list: [
          "New: Reorganized block settings with custom panel iconography.",
          "Update: Added Word Wrap, Line Numbers, Title Bar, and Copy Button to the free version.",
          "Update: Added HTML, CSS, JavaScript syntaxes and basic editor color themes to the free version.",
          "Fix: Resolved icon layout and coloring style alignment conflicts in block sidebar."
        ],
      },
      {
        version: "2.0.4 - 23 February 2026",
        type: 'update',
        list: ["Redesigned the dashboard with a modern and improved user interface, replacing the previous outdated layout."],
      },
      {
        version: "2.0.3 - 2 December 2025",
        type: 'update',
        list: ["Updated and offers to plugins description."],
      },
      {
        version: "2.0.2 - 25 November 2025",
        type: 'update', 
        list: ["Update freemius sdk and little fixes."],
      },
      {
        version: "2.0.1 - 5 November 2025",
        type: 'update',
        list: ["Update free SDK"],
      },
      {
        version: "2.0.0, 15 September, 2025",
        type: 'update',
        list: ["Update Modern Dashboard and Fixed Issues"],
      },
    ],
    // Keep in step with bin/product-data.js.
    proFeatures: [
      "Show the code to visitors with syntax highlighting",
      "40+ editor themes",
      "More languages: PHP, Python, Java, SQL and JSON",
      "Copy button type, text and position",
      "Tab size, Fold gutter, Highlight active line and code suggestion settings",
      "Editor height and width",
      "Run the code in a sandbox iframe with its own size"
    ],
  }
}

export const demoInfo = {
  allInOneLabel: 'See All Demos',
  allInOneLink: "https://bblockswp.com/demo/advance-custom-html-all-demos/",
  demos: [
    {
      icon: "",
      title: "Created a Design",
      description: "Created a Table Using Advance Custom HTML",
      type: "iframe",
      url: "https://bblockswp.com/demo/advance-custom-html/",
    },
    {
      icon: "",
      title: "Code Snippets like GitHub",
      description: "Display code snippets in GitHub(Dark) theme (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/display-code-snippets-in-githubdark/",
    },
    {
      icon: "",
      title: "Code Snippets with Heading & Copy Button",
      description: "Display code snippets with heading & copy button (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/display-code-snippets-with-heading-copy-button-pro/",
    },
    {
      icon: "",
      title: "Python Code Snippets with Copy Button",
      description: "Display some python code with copy button(Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/display-some-python-code-snippets-with-copy-button-pro/",
    },
    {
      icon: "",
      title: "Snippets with Copy Button at Bottom Right Position",
      description:
        "Code snippets wit copy button text in Bottom Right position (Pro)",
      type: "iframe",
      url: "https://bblockswp.com/demo/code-snippets-with-heading-copy-button-text-in-bottom-right-position-pro/",
    },
  ]
}

export const pricingInfo = {
  pluginId: 16894,
  planId: 28164,
  licenses: [
    1,
    3,
    null
  ],
  button: {
    label: 'Buy Now ➜'
  },
  featured: {
    selected: 3, // choose from licenses item
  }
}

export const gutenbergTabIcon = (
  <svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth={2} strokeLinecap='round' strokeLinejoin='round'>
    <rect x='3' y='3' width='7' height='7' rx='1' />
    <rect x='14' y='3' width='7' height='7' rx='1' />
    <rect x='3' y='14' width='7' height='7' rx='1' />
    <rect x='14' y='14' width='7' height='7' rx='1' />
  </svg>
);

export const welcomeInfo = (adminUrl) => ({
  keywords: ['Gutenberg Block', 'HTML, CSS & JavaScript', 'Live Preview', 'Syntax Highlighting', 'Custom Themes', 'Draggable Preview'],
  keywordsLabel: 'Features',
  gettingStarted: {
    tabs: [
      {
        key: 'gutenberg',
        label: 'Gutenberg',
        icon: gutenbergTabIcon,
        steps: [
          {
            num: 1,
            title: 'Insert the Block',
            body: 'Click <strong>+</strong> in the Gutenberg editor and search for <strong>Advance Custom HTML</strong>.',
            link: { url: `${adminUrl}post-new.php`, label: 'Open Editor' }
          },
          {
            num: 2,
            title: 'Add Your Code',
            body: 'Write or paste your custom HTML, CSS and JavaScript directly into the editor block.'
          },
          {
            num: 3,
            title: 'Live Preview & Customize',
            body: 'Adjust themes, toggle wrap, line numbers, and styling from the block settings panel, then click <strong>Publish</strong>.'
          }
        ]
      }
    ]
  }
});
