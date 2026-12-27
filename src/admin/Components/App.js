import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Welcome from './Welcome';
import Demos from '../../../../bpl-tools/Admin/Demos';
// The Base components show the plans shipped with the plugin (utils/product.json, refreshed by
// bin/product-data.js): the page requests nothing from our servers.
import PricingBase from '../../../../bpl-tools/Admin/Pricing/Base';
import FeatureCompareBase from '../../../../bpl-tools/Admin/FeatureCompare/Base';
import OurPlugins from '../../../../bpl-tools/Admin/OurPlugins';

import Layout from './Layout';
import { demoInfo, pricingInfo, welcomeInfo } from '../utils/data';
import product from '../utils/product.json';

// The bPlugins plugins that are open on WordPress.org, so no card leads to a closed plugin.
const openPlugins = ['3d-viewer', 'html5-video-player', 'pdf-poster', 'document-emberdder', 'advance-custom-html', 'b-carousel-block', 'embed-lottie-player'];

const App = (props) => {
  const { adminUrl } = props;

  return <Router>
    <Routes>
      <Route path='/' element={<Layout {...props} />}>
        <Route index element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

        <Route path='welcome' element={<Welcome {...props} {...welcomeInfo(adminUrl)} />} />

        <Route path='demos' element={<Demos demoInfo={demoInfo} {...props} />} />

        <Route path='pricing' element={<PricingBase pricingInfo={pricingInfo} options={{}} {...props} product={product} />} />

        <Route path='feature-comparison' element={<FeatureCompareBase plans={['free', 'pro']} {...props} product={product} />} />

        <Route path='our-plugins' element={<OurPlugins {...props} slugs={openPlugins} />} />

        <Route path='*' element={<Navigate to='/welcome' replace />} />
      </Route>
    </Routes>
  </Router>
}
export default App;