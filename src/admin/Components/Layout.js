import { __ } from '@wordpress/i18n';
import { Outlet, Link, useLocation } from 'react-router-dom';

import Header from '../../../../bpl-tools/Admin/Header/Free';

const navigation = [
  { name: __('Welcome', 'advance-custom-html'), href: '/welcome' },
  { name: __('Demos', 'advance-custom-html'), href: '/demos' },
  { name: __('Pricing', 'advance-custom-html'), href: '/pricing' },
  { name: __('Feature Comparison', 'advance-custom-html'), href: '/feature-comparison' }
];

const Layout = (props) => {
  const location = useLocation();

  return <div className='bPlDashboard'>
    <Header {...props}>
      <nav className='bPlDashboardNav'>
        {navigation
          ?.map((item, index) => <Link
            key={index}
            to={item.href}
            className={`navLink ${location.pathname === item.href ? 'active' : ''}`}
          >
            {item.name}
          </Link>)}
      </nav>
    </Header>

    <main className='bPlDashboardMain'>
      <Outlet />
    </main>
  </div>
}
export default Layout;