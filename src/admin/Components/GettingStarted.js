/**
 * The "Getting Started" card: a copy of bpl-tools Admin/Welcome/GettingStarted without its video link. The step texts
 * can be translated, so they are shown as React elements (SafeHTML), never as raw HTML.
 */

import { useState } from 'react';
import { __ } from '@wordpress/i18n';

import SafeHTML from '../../../../bpl-tools/Components/SafeHTML/SafeHTML';
import '../../../../bpl-tools/Admin/Welcome/GettingStarted/style.scss';

const GettingStarted = ({ tabs, pages }) => {
  const [active, setActive] = useState(0);

  return <div className='bPlDashboardGettingStarted bPlDashboardCard'>
    <div className='header'>
      <h2>{__('Getting Started', 'advance-custom-html')}</h2>
      <p>{__('Pick how you\'d like to start with the plugin - the steps below adapt to your workflow.', 'advance-custom-html')}</p>
    </div>

    <div className='tabsNav' role='tablist'>
      {tabs.map((tab, index) => <button
        key={tab.key}
        type='button'
        role='tab'
        aria-selected={active === index}
        className={`tab ${active === index ? 'isActive' : ''}`}
        onClick={() => setActive(index)}
      >
        {tab.icon && <span className='tabIcon'>{tab.icon}</span>}
        <span>{tab.label}</span>
      </button>)}
    </div>

    <div className='tabsViewport'>
      <div className='tabsTrack' style={{ transform: `translateX(-${active * 100}%)` }}>
        {tabs.map((tab) => <div
          key={tab.key}
          className='tabPanel'
          role='tabpanel'
          aria-hidden={tabs[active].key !== tab.key}
        >
          <div className='steps'>
            {tab.steps.map((step) => <div key={step.num} className='step'>
              <span className='stepNum'>{step.num}</span>

              <div className='stepBody'>
                <h3>{step.title}</h3>
                <SafeHTML as='p' html={step.body} />
                {step.link && <a className='stepLink' href={step.link.url}>{step.link.label} →</a>}
              </div>
            </div>)}
          </div>
        </div>)}
      </div>
    </div>

    <div className='docs'>
      <div>
        <h3>{__('Read the Full Documentation', 'advance-custom-html')}</h3>
        <p>{__('Browse guides, settings reference, and examples for every feature.', 'advance-custom-html')}</p>
      </div>

      <div className='docsActions'>
        <a className='docsBtn' href={pages?.docs || 'https://bplugins.com/docs/'} target='_blank' rel='noopener noreferrer'>{__('Read Documentation →', 'advance-custom-html')}</a>
      </div>
    </div>
  </div>;
};
export default GettingStarted;
