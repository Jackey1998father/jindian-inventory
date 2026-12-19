import {
  IconBarcode,
  IconBell,
  IconBuilding,
  IconPuzzle,
  IconSettings,
  IconShield,
  IconUser,
  IconUsers
} from '@tabler/icons-react';
import type { ReactNode } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';

import { navigateToLink } from '@lib/functions/Navigation';
import { getNavTabs } from '../../defaults/links';
import { usePluginUIFeature } from '../../hooks/UsePluginUIFeature';
import { useGlobalSettingsState } from '../../states/SettingsStates';
import { useUserState } from '../../states/UserState';
import type { NavigationUIFeature } from '../plugins/PluginUIFeatureTypes';

type Destination = {
  key: string;
  label: string;
  path: string;
  icon: ReactNode;
};

export function WorkspaceNav({ close }: Readonly<{ close?: () => void }>) {
  const user = useUserState();
  const settings = useGlobalSettingsState();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const tabs = getNavTabs(user);
  const plugins = usePluginUIFeature<NavigationUIFeature>({
    featureType: 'navigation',
    context: {}
  });

  const destinations = (names: string[]): Destination[] =>
    names.flatMap((name) => {
      const tab = tabs.find((item) => item.name === name);
      return tab
        ? [
            {
              key: tab.name,
              label: tab.title,
              path: `/${tab.name}`,
              icon: tab.icon
            }
          ]
        : [];
    });

  const groups = [
    {
      label: '工作区',
      items: destinations(['home', 'part', 'stock'])
    },
    {
      label: '业务流程',
      items: destinations(['purchasing', 'manufacturing', 'sales'])
    },
    {
      label: '个人与组织',
      items: [
        {
          key: 'notifications',
          label: '消息通知',
          path: '/notifications',
          icon: <IconBell />
        },
        {
          key: 'users',
          label: '用户',
          path: '/core/index/users',
          icon: <IconUsers />
        },
        {
          key: 'groups',
          label: '用户组',
          path: '/core/index/groups',
          icon: <IconBuilding />
        },
        {
          key: 'profile',
          label: '个人设置',
          path: '/settings/user',
          icon: <IconUser />
        },
        ...(user.isStaff()
          ? [
              {
                key: 'system',
                label: '系统设置',
                path: '/settings/system',
                icon: <IconSettings />
              },
              {
                key: 'admin',
                label: '管理中心',
                path: '/settings/admin',
                icon: <IconShield />
              }
            ]
          : [])
      ]
    }
  ];

  return (
    <nav className='jd-workspace-nav' aria-label='工作区导航'>
      {groups
        .filter(({ items }) => items.length > 0)
        .map(({ label, items }) => (
          <section className='jd-nav-group' key={label} aria-label={label}>
            <h2>{label}</h2>
            {items.map(({ key, path, icon, label }) => (
              <NavLink
                className='jd-nav-item'
                key={key}
                to={key === 'home' && pathname === '/' ? '/' : path}
                onClick={close}
                end={key === 'home'}
              >
                {icon}
                <span>{label}</span>
              </NavLink>
            ))}
          </section>
        ))}
      {plugins.length > 0 && (
        <section className='jd-nav-group' aria-label='扩展功能'>
          <h2>扩展功能</h2>
          {plugins.map(({ options }) => (
            <button
              className='jd-nav-item'
              key={options.key}
              type='button'
              onClick={(event) => {
                close?.();
                navigateToLink(options.options.url, navigate, event);
              }}
            >
              <IconPuzzle />
              <span>{options.title}</span>
            </button>
          ))}
        </section>
      )}
      {settings.isSet('BARCODE_ENABLE') && (
        <NavLink className='jd-nav-item jd-nav-scan' to='/scan' onClick={close}>
          <IconBarcode />
          <span>扫码识别</span>
        </NavLink>
      )}
    </nav>
  );
}
