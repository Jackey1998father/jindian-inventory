import { Trans } from '@lingui/react/macro';
import {
  Button,
  Divider,
  Group,
  Loader,
  Paper,
  Stack,
  Title
} from '@mantine/core';
import { Outlet, useNavigate } from 'react-router-dom';
import SplashScreen from '../../components/SplashScreen';
import mascots from '../../components/items/jindian-mascots.png';
import { InvenTreeLogo } from '../../components/items/InvenTreeLogo';
import { doLogout } from '../../functions/auth';

export default function LoginLayoutComponent() {
  return (
    <SplashScreen>
      <main className='jd-auth'>
        <aside className='jd-auth-aside' aria-label='锦点库存管理'>
          <div className='jd-auth-brand'>
            <span className='jd-brand-mark'>
              <InvenTreeLogo />
            </span>
            <strong>锦点库存管理</strong>
          </div>
          <div className='jd-welcome-art' aria-hidden='true'>
            <div className='jd-art-disk' />
            <img src={mascots} alt='' />
          </div>
        </aside>
        <Stack className='jd-auth-flow' gap='md'>
          <Outlet />
        </Stack>
      </main>
    </SplashScreen>
  );
}

export function Wrapper({
  children,
  titleText,
  logOff = false,
  loader = false,
  smallPadding = false
}: Readonly<{
  children?: React.ReactNode;
  titleText: string;
  logOff?: boolean;
  loader?: boolean;
  smallPadding?: boolean;
}>) {
  const navigate = useNavigate();

  return (
    <Paper className='jd-auth-card' withBorder>
      <Stack gap={smallPadding ? 0 : 'md'}>
        <Title order={1} className='jd-auth-title'>
          {titleText}
        </Title>
        {loader && (
          <Group justify='center'>
            <Loader />
          </Group>
        )}
        {children}
        {logOff && (
          <>
            <Divider p='xs' />
            <Button onClick={() => doLogout(navigate)} color='red'>
              <Trans>Log off</Trans>
            </Button>
          </>
        )}
      </Stack>
    </Paper>
  );
}
