import { ActionIcon } from '@mantine/core';
import { type ReactNode, forwardRef } from 'react';
import { NavLink } from 'react-router-dom';

import { useServerApiState } from '../../states/ServerApiState';
import jindianLogo from './jindian-logo.png';

export const InvenTreeLogoHomeButton = forwardRef<HTMLDivElement>(
  (props, ref) => {
    return (
      <div ref={ref} {...props}>
        <NavLink to={'/'}>
          <ActionIcon size={28} variant='transparent'>
            <InvenTreeLogo />
          </ActionIcon>
        </NavLink>
      </div>
    );
  }
);

export function InvenTreeLogo(): ReactNode {
  const logo = useServerApiState((state) => state.server.customize?.logo);
  // The stock server response reports its default logo as a customization.
  const isCustomLogo =
    logo && !logo.split(/[?#]/, 1)[0].endsWith('/static/img/inventree.png');
  return (
    <img src={isCustomLogo ? logo : jindianLogo} alt='锦点标志' height={28} />
  );
}
