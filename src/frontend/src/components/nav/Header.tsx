import { t } from '@lingui/core/macro';
import {
  ActionIcon,
  Alert,
  Box,
  Group,
  Indicator,
  Text,
  Tooltip,
  UnstyledButton
} from '@mantine/core';
import { useDisclosure, useDocumentVisibility } from '@mantine/hooks';
import {
  IconBell,
  IconChevronRight,
  IconMenu2,
  IconSearch,
  IconUserBolt
} from '@tabler/icons-react';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

import { ApiEndpoints } from '@lib/enums/ApiEndpoints';
import { apiUrl } from '@lib/functions/Api';
import { useInvenTreeHotkeys } from '@lib/functions/Events';
import { useShallow } from 'zustand/react/shallow';
import { api } from '../../App';
import { getNavTabs } from '../../defaults/links';
import { useLocalState } from '../../states/LocalState';
import { useServerApiState } from '../../states/ServerApiState';
import {
  useGlobalSettingsState,
  useUserSettingsState
} from '../../states/SettingsStates';
import { useUserState } from '../../states/UserState';
import { ScanButton } from '../buttons/ScanButton';
import { SpotlightButton } from '../buttons/SpotlightButton';
import { Alerts, errorCodeLink } from './Alerts';
import { MainMenu } from './MainMenu';
import { NavHoverMenu } from './NavHoverMenu';
import { NavigationDrawer } from './NavigationDrawer';
import { NotificationDrawer } from './NotificationDrawer';
import { SearchDrawer } from './SearchDrawer';

const utilityLabels: Record<string, string> = {
  company: '往来单位',
  core: '组织管理',
  notifications: '消息通知',
  plugin: '扩展功能',
  scan: '扫码识别',
  settings: '设置'
};

export function Header() {
  const [navigationOpen, setNavigationOpen] = useLocalState(
    useShallow((state) => [state.navigationOpen, state.setNavigationOpen])
  );
  const [searchOpened, search] = useDisclosure(false);
  const [notificationsOpened, notifications] = useDisclosure(false);
  const [showElevated, setShowElevated] = useState(true);
  const announcement = useServerApiState(
    (state) => state.server.customize?.navbar_message
  );
  const globalSettings = useGlobalSettingsState();
  const userSettings = useUserSettingsState();
  const user = useUserState();
  const { pathname } = useLocation();
  const section = pathname.split('/')[1] || 'home';
  const tabs = getNavTabs(user);
  const currentSection =
    tabs.find((tab) => tab.name === section)?.title ??
    utilityLabels[section] ??
    '工作区';
  const mobileTabs = tabs.filter((tab) =>
    ['home', 'part', 'stock'].includes(tab.name)
  );

  useInvenTreeHotkeys([
    ['/', t`Open search`, search.open],
    ['mod+/', t`Open search`, search.open]
  ]);

  const visibility = useDocumentVisibility();
  const unread = useQuery({
    queryKey: ['notification-count', visibility],
    enabled: user.isLoggedIn() && visibility === 'visible',
    queryFn: async () => {
      const response = await api.get(apiUrl(ApiEndpoints.notifications_list), {
        params: { read: false, limit: 1 }
      });
      return response.data?.count ?? 0;
    },
    refetchInterval: 60_000,
    refetchOnMount: true,
    refetchOnWindowFocus: false,
    staleTime: 30_000
  });
  const unreadCount = unread.data ?? 0;

  const elevatedBanner =
    (user.isSuperuser() &&
      globalSettings.isSet('INVENTREE_SHOW_SUPERUSER_BANNER', true)) ||
    (user.isStaff() &&
      globalSettings.isSet('INVENTREE_SHOW_ADMIN_BANNER', true));

  return (
    <div
      className='jd-header'
      data-sticky={userSettings.isSet('STICKY_HEADER', true)}
    >
      <SearchDrawer opened={searchOpened} onClose={search.close} />
      <NavigationDrawer
        opened={navigationOpen}
        close={() => setNavigationOpen(false)}
      />
      <NotificationDrawer
        opened={notificationsOpened}
        onClose={() => {
          unread.refetch();
          notifications.close();
        }}
      />
      <header className='jd-topbar'>
        <div className='jd-topbar-mobile-brand'>
          <NavHoverMenu openDrawer={() => setNavigationOpen(true)} />
        </div>
        <div className='jd-topbar-location'>
          <span>仓储管理</span>
          <IconChevronRight size={13} aria-hidden='true' />
          <strong>{currentSection}</strong>
        </div>
        <UnstyledButton
          className='jd-search-trigger'
          onClick={search.open}
          aria-label='打开搜索'
        >
          <IconSearch size={19} aria-hidden='true' />
          <span>搜索物料、库存、单据</span>
          <kbd aria-hidden='true'>/</kbd>
        </UnstyledButton>
        <Group className='jd-header-actions' gap={4} wrap='nowrap'>
          {userSettings.isSet('SHOW_SPOTLIGHT') && (
            <Box visibleFrom='sm'>
              <SpotlightButton hotkey />
            </Box>
          )}
          {globalSettings.isSet('BARCODE_ENABLE') && <ScanButton hotkey />}
          <Indicator
            size={16}
            label={unreadCount}
            color='orange'
            disabled={unreadCount <= 0}
            inline
          >
            <Tooltip position='bottom-end' label={t`Notifications`}>
              <ActionIcon
                onClick={notifications.open}
                variant='transparent'
                aria-label='打开消息通知'
              >
                <IconBell />
              </ActionIcon>
            </Tooltip>
          </Indicator>
          <Alerts />
          <MainMenu />
        </Group>
      </header>
      {announcement && (
        <Text className='jd-announcement' size='sm'>
          {/* biome-ignore lint/security/noDangerouslySetInnerHtml: Existing server-provided announcement */}
          <span dangerouslySetInnerHTML={{ __html: announcement }} />
        </Text>
      )}
      {showElevated && elevatedBanner && (
        <Alert
          className='jd-privilege-alert'
          icon={<IconUserBolt size={18} />}
          color={user.isSuperuser() ? 'red' : 'orange'}
          withCloseButton
          closeButtonLabel='关闭权限提醒'
          onClose={() => setShowElevated(false)}
        >
          {t`The current user has elevated privileges and should not be used for regular usage.`}{' '}
          {errorCodeLink('INVE-W14')}
        </Alert>
      )}
      <nav className='jd-mobile-nav' aria-label='手机快捷导航'>
        {mobileTabs.map((tab) => (
          <NavLink
            key={tab.name}
            to={tab.name === 'home' && pathname === '/' ? '/' : `/${tab.name}`}
            end={tab.name === 'home'}
          >
            {tab.icon}
            <span>{tab.title}</span>
          </NavLink>
        ))}
        <UnstyledButton onClick={() => setNavigationOpen(true)}>
          <IconMenu2 />
          <span>全部功能</span>
        </UnstyledButton>
      </nav>
    </div>
  );
}
