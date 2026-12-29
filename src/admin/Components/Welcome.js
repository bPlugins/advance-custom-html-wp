import '../../../../bpl-tools/Admin/Welcome/style.scss';

import FreeOverview from '../../../../bpl-tools/Admin/Welcome/Overview/Free';
import Info from '../../../../bpl-tools/Admin/Welcome/Info';
import GettingStarted from './GettingStarted';
import Changelog from './Changelog';
import ProFeatures from './ProFeatures';

/**
 * Welcome page. Same layout as the bpl-tools Welcome for a free plugin (overview, getting started,
 * changelog, Pro features card, help cards), built from the same bpl-tools parts, with the local
 * GettingStarted, Changelog and ProFeatures cards.
 */
const Welcome = (props) => {
  const { gettingStarted, pages } = props;

  return <div className='bPlDashboardWelcome'>
    <div className='heroRow'>
      <FreeOverview {...props} />

      <GettingStarted {...gettingStarted} pages={pages} />
    </div>

    <div className='contentRow'>
      <Changelog {...props} />

      <ProFeatures {...props} />
    </div>

    <Info {...props} />
  </div>;
};
export default Welcome;
