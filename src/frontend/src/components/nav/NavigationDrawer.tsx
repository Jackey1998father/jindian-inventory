import { Drawer, Group } from '@mantine/core';

import { InvenTreeLogo } from '../items/InvenTreeLogo';
import { WorkspaceNav } from './WorkspaceNav';

export function NavigationDrawer({
  opened,
  close
}: Readonly<{
  opened: boolean;
  close: () => void;
}>) {
  return (
    <Drawer
      opened={opened}
      onClose={close}
      size='min(100%, 360px)'
      title={
        <Group wrap='nowrap' gap='sm'>
          <span className='jd-brand-mark'>
            <InvenTreeLogo />
          </span>
          <strong>锦点 · 功能导航</strong>
        </Group>
      }
      closeButtonProps={{ 'aria-label': '关闭导航' }}
    >
      <WorkspaceNav close={close} />
    </Drawer>
  );
}
