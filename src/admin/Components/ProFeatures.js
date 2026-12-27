import { __, sprintf } from '@wordpress/i18n';

import Button from '../../../../bpl-tools/Components/Button/Button';
import { checkIcon } from '../../../../bpl-tools/Admin/utils/icons';

// Same look as the bpl-tools Welcome "ProAds" card (its styles are reused). The heading names what
// Pro adds: the free plugin locks nothing.
import '../../../../bpl-tools/Admin/Welcome/ProAds/style.scss';

const ProFeatures = ({ name, proFeatures }) => <div className='bPlDashboardWelcomeProAds bPlDashboardCard'>
  <div className='content'>
    <h3>{sprintf(
      /* translators: %s: Plugin name. */
      __('What %s Pro adds', 'advance-custom-html'),
      name
    )}</h3>

    {proFeatures?.length > 0 && <ul>
      {proFeatures.map((f, i) => <li key={i}>
        <span>{checkIcon}</span>
        {f}
      </li>)}
    </ul>}

    <Button href='#pricing'>{__('View Pricing Plan', 'advance-custom-html')}</Button>
  </div>
</div>;
export default ProFeatures;
