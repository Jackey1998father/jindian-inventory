import { Text } from '@mantine/core';

export function LanguageSelect({ width = 80 }: Readonly<{ width?: number }>) {
  return (
    <Text w={width} size='sm'>
      简体中文
    </Text>
  );
}
