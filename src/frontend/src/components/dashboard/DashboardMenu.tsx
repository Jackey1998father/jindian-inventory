import { t } from '@lingui/core/macro';
import { Trans } from '@lingui/react/macro';
import {
  ActionIcon,
  Group,
  Indicator,
  Menu,
  Paper,
  Tooltip
} from '@mantine/core';
import {
  IconCircleCheck,
  IconDotsVertical,
  IconLayout2,
  IconLayoutGridAdd,
  IconLayoutGridRemove
} from '@tabler/icons-react';
/**
 * A menu for editing the dashboard layout
 */
export default function DashboardMenu({
  editing,
  removing,
  onAddWidget,
  onStartEdit,
  onStartRemove,
  onClear,
  onAcceptLayout
}: Readonly<{
  editing: boolean;
  removing: boolean;
  onAddWidget: () => void;
  onStartEdit: () => void;
  onStartRemove: () => void;
  onClear: () => void;
  onAcceptLayout: () => void;
}>) {
  return (
    <Paper className='jd-dashboard-toolbar'>
      <Group justify='space-between' wrap='nowrap'>
        <h2>运营看板</h2>

        <Group justify='right' wrap='nowrap'>
          {(editing || removing) && (
            <Tooltip label={t`Accept Layout`} onClick={onAcceptLayout}>
              <ActionIcon
                aria-label={'dashboard-accept-layout'}
                color='green'
                variant='transparent'
              >
                <IconCircleCheck />
              </ActionIcon>
            </Tooltip>
          )}
          <Menu
            shadow='md'
            width={200}
            openDelay={100}
            closeDelay={400}
            position='bottom-end'
          >
            <Menu.Target>
              <Indicator
                color='red'
                position='bottom-center'
                processing
                disabled={!editing}
              >
                <ActionIcon variant='transparent' aria-label='dashboard-menu'>
                  <IconDotsVertical />
                </ActionIcon>
              </Indicator>
            </Menu.Target>

            <Menu.Dropdown>
              <Menu.Label>
                <Trans>Dashboard</Trans>
              </Menu.Label>

              {!editing && !removing && (
                <Menu.Item
                  leftSection={<IconLayout2 color='blue' size={14} />}
                  onClick={onStartEdit}
                >
                  <Trans>Edit Layout</Trans>
                </Menu.Item>
              )}

              {!editing && !removing && (
                <Menu.Item
                  leftSection={<IconLayoutGridAdd color='green' size={14} />}
                  onClick={onAddWidget}
                >
                  <Trans>Add Widget</Trans>
                </Menu.Item>
              )}

              {!editing && !removing && (
                <Menu.Item
                  leftSection={<IconLayoutGridRemove color='red' size={14} />}
                  onClick={onStartRemove}
                >
                  <Trans>Remove Widgets</Trans>
                </Menu.Item>
              )}

              {!editing && !removing && (
                <Menu.Item
                  leftSection={<IconLayoutGridRemove color='red' size={14} />}
                  onClick={onClear}
                >
                  <Trans>Clear Widgets</Trans>
                </Menu.Item>
              )}

              {(editing || removing) && (
                <Menu.Item
                  leftSection={<IconCircleCheck color='green' size={14} />}
                  onClick={onAcceptLayout}
                >
                  <Trans>Accept Layout</Trans>
                </Menu.Item>
              )}
            </Menu.Dropdown>
          </Menu>
        </Group>
      </Group>
    </Paper>
  );
}
