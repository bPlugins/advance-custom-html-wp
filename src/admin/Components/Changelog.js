/**
 * The "Release Notes" card: a copy of bpl-tools Admin/Welcome/Changelog. The notes can be translated, so they are shown
 * as React elements (SafeHTML), never as raw HTML.
 */

import { __ } from '@wordpress/i18n';

import SafeHTML from '../../../../bpl-tools/Components/SafeHTML/SafeHTML';
import '../../../../bpl-tools/Admin/Welcome/Changelog/style.scss';

// Shown newest first, as many as before.
const LIMIT = 5;

const Changelog = ({ changelogs }) => <div className='bPlDashboardChangelog bPlDashboardCard'>
  <h3>{__('Release Notes(Changelog)...', 'advance-custom-html')}</h3>

  <div className='allChangelogs'>
    {changelogs.slice(0, LIMIT).map(({ type, version, list }) => <div key={version} className={`changelog ${'new' === type ? 'new' : 'update'}`}>
      <ul className='list'>
        {list.map((item, i) => <SafeHTML key={i} as='li' html={item} />)}
      </ul>

      <p className='time'>{version}</p>
    </div>)}
  </div>
</div>;
export default Changelog;
