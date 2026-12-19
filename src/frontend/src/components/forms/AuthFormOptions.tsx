import { ActionIcon, Center, Group, Tooltip } from '@mantine/core';
import { IconServer } from '@tabler/icons-react';

import { ColorToggle } from '../items/ColorToggle';

export function AuthFormOptions({
  hostname,
  toggleHostEdit
}: Readonly<{
  hostname: string;
  toggleHostEdit: () => void;
}>) {
  return (
    <Center mx={'md'}>
      <Group>
        <ColorToggle />
        {window.INVENTREE_SETTINGS.show_server_selector && (
          <Tooltip label={hostname}>
            <ActionIcon
              size='lg'
              variant='transparent'
              onClick={toggleHostEdit}
            >
              <IconServer />
            </ActionIcon>
          </Tooltip>
        )}
      </Group>
    </Center>
  );
}
