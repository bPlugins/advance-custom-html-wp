import { __ } from '@wordpress/i18n';

import icon from '../images/icon-128x128.png';
import thumbnail from '../images/advance-custom-html.png';
import plans from './product.json';

const slug = 'advance-custom-html';

// What each version really does (keep in step with the lists in readme.txt). They are written here, not taken from the
// sales site, so a change there can't misstate the free plugin.
const freeFeatures = [
  __("Run your own HTML, CSS and JavaScript on the page", 'advance-custom-html'),
  __("Edit code and preview output together", 'advance-custom-html'),
  __("Live Output Preview", 'advance-custom-html'),
  __("Autocomplete suggestions", 'advance-custom-html'),
  __("Draggable Preview Panel", 'advance-custom-html'),
  __("Editor Font Size", 'advance-custom-html'),
  __("4 editor themes", 'advance-custom-html'),
  __("Line numbers and word wrap in the editor", 'advance-custom-html'),
  __("Title bar and copy button in the editor", 'advance-custom-html'),
  __("Fully responsive", 'advance-custom-html'),
  __("Lightweight and fast", 'advance-custom-html'),
];

const proFeatures = [
  __("Show the code to visitors with syntax highlighting", 'advance-custom-html'),
  __("40+ editor themes", 'advance-custom-html'),
  __("More languages: PHP, Python, Java, SQL and JSON", 'advance-custom-html'),
  __("Copy button type, text and position", 'advance-custom-html'),
  __("Tab size, Fold gutter, Highlight active line and code suggestion settings", 'advance-custom-html'),
  __("Editor height and width", 'advance-custom-html'),
  __("Run the code in a sandbox iframe with its own size", 'advance-custom-html')
];

const planInfo = {
  free: { title: __('Free', 'advance-custom-html'), features: freeFeatures },
  pro: { title: __('Pro', 'advance-custom-html'), features: [...freeFeatures, ...proFeatures] },
};

// The plans for the Pricing and Feature Comparison tabs: ids and prices from product.json (bin/product-data.js).
export const product = {
  ...plans,
  plans: plans.plans.map((plan) => ({
    ...plan,
    title: planInfo[plan.name].title,
    features: planInfo[plan.name].features.map((title) => ({ title })),
  })),
};

export const dashboardInfo = (info) => {
  const { version, adminUrl = '' } = info;

  return {
    name: __('Advance Custom HTML', 'advance-custom-html'),
    description: __("Advance Custom HTML lets you add your own HTML, CSS and JavaScript to WordPress posts and pages. The code editor in the block has syntax highlighting, themes and a live preview with a draggable panel.", 'advance-custom-html'),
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
        version: "2.1.5 - 29 December 2026",
        type: 'update',
        list: [
          __("Fix: The editor border settings open on WordPress 6.6 and 6.7.", 'advance-custom-html'),
          __("Fix: The list of our other plugins opens again.", 'advance-custom-html'),
          __("Fix: Blocks saved in Pro with PHP, Python or another Pro language can be edited again.", 'advance-custom-html'),
          __("Fix: Saved colours, sizes, fonts and borders are checked more strictly in the editor.", 'advance-custom-html'),
          __("Update: Emails about offers are a separate choice on the opt-in screen.", 'advance-custom-html'),
          __("Update: More texts can be translated, and the settings styles stay inside this block's own panels.", 'advance-custom-html'),
          __("Update: New picture on this page, and clearer names for the Pro demos.", 'advance-custom-html')
        ],
      },
      {
        version: "2.1.4 - 28 December 2026",
        type: 'update',
        list: [
          __("Remove: The Black Friday deal page, the offer card and the Plugins-page deal link (the sale has ended).", 'advance-custom-html'),
          __("Update: Corrected the free and Pro feature lists.", 'advance-custom-html'),
          __("Update: Tested with WordPress 7.2.", 'advance-custom-html'),
          __("Update: This page ships its plans, prices and pictures, so it loads nothing from other sites.", 'advance-custom-html'),
          __("Update: The editor styles now affect only this block and its settings.", 'advance-custom-html'),
          __("Update: Pages with the block load less JavaScript: an unused script and React are gone.", 'advance-custom-html'),
          __("Fix: Style values are checked before they are printed in the editor.", 'advance-custom-html'),
          __("Fix: When both the free and Pro versions are active, Pro runs and your blocks stay on the page.", 'advance-custom-html'),
          __("Fix: Deleting the Pro version no longer stops with an error or switches the free version off.", 'advance-custom-html'),
          __("Fix: PHP warning after skipping the opt-in.", 'advance-custom-html')
        ],
      },
      {
        version: "2.1.3 - 2 December 2026",
        type: 'new',
        list: [
          __("New: Black Friday deal page under Tools (free sites only, while the sale runs) with live sale prices, a countdown and checkout with the coupon applied.", 'advance-custom-html'),
          __("Update: The dashboard offer card and the Plugins-page link now open the deal page; the sale runs until 7 December 2026.", 'advance-custom-html')
        ],
      },
      {
        version: "2.1.2 - 17 November 2026",
        type: 'new',
        list: [
          __("Added: Black Friday & Cyber Monday seasonal campaign banner with special upgrade offers.", 'advance-custom-html')
        ],
      },
      {
        version: "2.1.1 - 5 July 2026",
        type: 'update',
        list: [
          __("Update: Updated modern dashboard layout and style.", 'advance-custom-html')
        ],
      },
      {
        version: "2.1.0 - 4 June 2026",
        type: 'new',
        list: [
          __("New: Reorganized block settings with custom panel iconography.", 'advance-custom-html'),
          __("Update: Added Word Wrap, Line Numbers, Title Bar, and Copy Button to the free version.", 'advance-custom-html'),
          __("Update: Added HTML, CSS, JavaScript syntaxes and basic editor color themes to the free version.", 'advance-custom-html'),
          __("Fix: Resolved icon layout and coloring style alignment conflicts in block sidebar.", 'advance-custom-html')
        ],
      },
      {
        version: "2.0.4 - 23 February 2026",
        type: 'update',
        list: [__("Redesigned the dashboard with a modern and improved user interface, replacing the previous outdated layout.", 'advance-custom-html')],
      },
      {
        version: "2.0.3 - 2 December 2025",
        type: 'update',
        list: [__("Updated and offers to plugins description.", 'advance-custom-html')],
      },
      {
        version: "2.0.2 - 25 November 2025",
        type: 'update', 
        list: [__("Update freemius sdk and little fixes.", 'advance-custom-html')],
      },
      {
        version: "2.0.1 - 5 November 2025",
        type: 'update',
        list: [__("Update free SDK", 'advance-custom-html')],
      },
      {
        version: "2.0.0, 15 September, 2025",
        type: 'update',
        list: [__("Update Modern Dashboard and Fixed Issues", 'advance-custom-html')],
      },
    ],
    proFeatures,
  }
}

export const demoInfo = {
  allInOneLabel: __('See All Demos', 'advance-custom-html'),
  allInOneLink: "https://bblockswp.com/demo/advance-custom-html-all-demos/",
  demos: [
    {
      icon: "",
      title: __("Created a Design", 'advance-custom-html'),
      description: __("Created a Table Using Advance Custom HTML", 'advance-custom-html'),
      url: "https://bblockswp.com/demo/advance-custom-html/",
    },
    {
      icon: "",
      title: __("Code Snippets like GitHub (Pro)", 'advance-custom-html'),
      description: __("Display code snippets in GitHub(Dark) theme (Pro)", 'advance-custom-html'),
      url: "https://bblockswp.com/demo/display-code-snippets-in-githubdark/",
    },
    {
      icon: "",
      title: __("Code Snippets with Heading & Copy Button (Pro)", 'advance-custom-html'),
      description: __("Display code snippets with heading & copy button (Pro)", 'advance-custom-html'),
      url: "https://bblockswp.com/demo/display-code-snippets-with-heading-copy-button-pro/",
    },
    {
      icon: "",
      title: __("Python Code Snippets with Copy Button (Pro)", 'advance-custom-html'),
      description: __("Display some python code with copy button(Pro)", 'advance-custom-html'),
      url: "https://bblockswp.com/demo/display-some-python-code-snippets-with-copy-button-pro/",
    },
    {
      icon: "",
      title: __("Snippets with Copy Button at Bottom Right Position (Pro)", 'advance-custom-html'),
      description: __("Code snippets wit copy button text in Bottom Right position (Pro)", 'advance-custom-html'),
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
    label: __('Buy Now ➜', 'advance-custom-html')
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
  keywords: [__('Gutenberg Block', 'advance-custom-html'), __('HTML, CSS & JavaScript', 'advance-custom-html'), __('Live Preview', 'advance-custom-html'), __('Syntax Highlighting', 'advance-custom-html'), __('Editor Themes', 'advance-custom-html'), __('Draggable Preview', 'advance-custom-html')],
  keywordsLabel: __('Features', 'advance-custom-html'),
  gettingStarted: {
    tabs: [
      {
        key: 'gutenberg',
        label: __('Gutenberg', 'advance-custom-html'),
        icon: gutenbergTabIcon,
        steps: [
          {
            num: 1,
            title: __('Insert the Block', 'advance-custom-html'),
            body: __('Click <strong>+</strong> in the Gutenberg editor and search for <strong>Advance Custom HTML</strong>.', 'advance-custom-html'),
            link: { url: `${adminUrl}post-new.php`, label: __('Open Editor', 'advance-custom-html') }
          },
          {
            num: 2,
            title: __('Add Your Code', 'advance-custom-html'),
            body: __('Write or paste your custom HTML, CSS and JavaScript directly into the editor block.', 'advance-custom-html')
          },
          {
            num: 3,
            title: __('Live Preview & Customize', 'advance-custom-html'),
            body: __('Adjust themes, toggle wrap, line numbers, and styling from the block settings panel, then click <strong>Publish</strong>.', 'advance-custom-html')
          }
        ]
      }
    ]
  }
});
