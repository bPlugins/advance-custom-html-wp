import '../../../../bpl-tools/Admin/Welcome/style.scss';

import FreeOverview from '../../../../bpl-tools/Admin/Welcome/Overview/Free';
import GettingStarted from '../../../../bpl-tools/Admin/Welcome/GettingStarted';
import Changelog from '../../../../bpl-tools/Admin/Welcome/Changelog';
import Info from '../../../../bpl-tools/Admin/Welcome/Info';
import ProFeatures from './ProFeatures';

/**
 * Welcome page. Same layout as the bpl-tools Welcome for a free plugin (overview, getting started,
 * changelog, Pro features card, help cards), built from the same bpl-tools parts, with the local
 * ProFeatures card.
 */
const Welcome = (props) => {
  const { gettingStarted, pages, changelogsLimit, changelogsReadMoreLabel } = props;
  const hasTabs = gettingStarted?.tabs?.length > 0;

  return <div className='bPlDashboardWelcome'>
    <div className={`heroRow ${hasTabs ? '' : 'singleCol'}`}>
      <FreeOverview {...props} />

      {hasTabs && <GettingStarted {...gettingStarted} pages={pages} />}
    </div>

    <div className='contentRow'>
      <Changelog {...props} limit={changelogsLimit} loadMoreLabel={changelogsReadMoreLabel} />

      <ProFeatures {...props} />
    </div>

    <Info {...props} />
  </div>;
};
export default Welcome;
