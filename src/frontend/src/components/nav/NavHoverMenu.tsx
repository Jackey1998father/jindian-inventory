import { UnstyledButton } from '@mantine/core';

import { InvenTreeLogo } from '../items/InvenTreeLogo';

export function NavHoverMenu({
  openDrawer
}: Readonly<{
  openDrawer: () => void;
}>) {
  return (
    <UnstyledButton
      onClick={() => openDrawer()}
      className='jd-brand'
      aria-label='打开功能导航'
      id='tip-ftu-nav2'
    >
      <span className='jd-brand-mark'>
        <InvenTreeLogo />
      </span>
      <span className='jd-wordmark' aria-hidden='true'>
        锦点
      </span>
    </UnstyledButton>
  );
}
