import {
  IconArrowRight,
  IconBarcode,
  IconBox,
  IconPackageExport,
  IconPackageImport
} from '@tabler/icons-react';
import { Link } from 'react-router-dom';

import DashboardLayout from '../../components/dashboard/DashboardLayout';
import mascots from '../../components/items/jindian-mascots.png';
import PageTitle from '../../components/nav/PageTitle';
import { getNavTabs } from '../../defaults/links';
import { useGlobalSettingsState } from '../../states/SettingsStates';
import { useUserState } from '../../states/UserState';

const workflow = [
  {
    module: 'purchasing',
    title: '采购收货',
    description: '查看采购单并登记到货',
    icon: IconPackageImport,
    color: 'orange'
  },
  {
    module: 'stock',
    title: '库内作业',
    description: '查库存、库位和调拨记录',
    icon: IconBox,
    color: 'green'
  },
  {
    module: 'sales',
    title: '销售出库',
    description: '查看销售单和待发货记录',
    icon: IconPackageExport,
    color: 'purple'
  }
];

export default function Home() {
  const user = useUserState();
  const settings = useGlobalSettingsState();
  const sections = getNavTabs(user);
  const steps = workflow.filter((item) =>
    sections.some((tab) => tab.name === item.module)
  );
  const canScan = settings.isSet('BARCODE_ENABLE');
  const canSeeStock = sections.some((tab) => tab.name === 'stock');
  const today = new Intl.DateTimeFormat('zh-CN', {
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  }).format(new Date());

  return (
    <div className='jd-workspace'>
      <PageTitle title='库房工作台' />
      <section className='jd-welcome' aria-labelledby='workspace-title'>
        <div className='jd-welcome-copy'>
          <span className='jd-work-date'>{today}</span>
          <h1 id='workspace-title'>库房工作台</h1>
          <p>把到货、在库和发货安排清楚。</p>
          {(canSeeStock || canScan) && (
            <div className='jd-welcome-actions'>
              {canSeeStock && (
                <Link className='jd-primary-link' to='/stock'>
                  查看库存 <IconArrowRight size={17} />
                </Link>
              )}
              {canScan && (
                <Link className='jd-secondary-link' to='/scan'>
                  <IconBarcode size={19} /> 扫码识别
                </Link>
              )}
            </div>
          )}
        </div>
        <div className='jd-welcome-art' aria-hidden='true'>
          <div className='jd-art-disk' />
          <img src={mascots} alt='' />
        </div>
      </section>

      <div className='jd-home-columns' data-with-workflow={steps.length > 0}>
        {steps.length > 0 && (
          <section className='jd-workflow' aria-labelledby='workflow-title'>
            <h2 id='workflow-title'>日常作业</h2>
            <div className='jd-workflow-list'>
              {steps.map(
                ({ module, title, description, icon: Icon, color }) => (
                  <Link
                    to={`/${module}`}
                    className='jd-workflow-link'
                    key={module}
                  >
                    <span className='jd-workflow-icon' data-color={color}>
                      <Icon size={23} />
                    </span>
                    <span className='jd-workflow-label'>
                      <strong>{title}</strong>
                      <small>{description}</small>
                    </span>
                    <IconArrowRight
                      className='jd-workflow-arrow'
                      size={17}
                      aria-hidden='true'
                    />
                  </Link>
                )
              )}
            </div>
          </section>
        )}
        <section className='jd-dashboard' aria-label='运营看板'>
          <DashboardLayout />
        </section>
      </div>
    </div>
  );
}
