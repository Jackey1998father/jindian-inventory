import { Switch } from '@mantine/core';
import { useEffect, useState } from 'react';

export function KeepFormOpenSwitch({
  onChange
}: { onChange?: (v: boolean) => void }) {
  const [keepOpen, setKeepOpen] = useState(false);

  useEffect(() => {
    onChange?.(keepOpen);
  }, [keepOpen]);

  return (
    <Switch
      checked={keepOpen}
      radius='lg'
      size='sm'
      label='保持表单打开'
      description='提交后继续显示表单'
      onChange={(e) => setKeepOpen(e.currentTarget.checked)}
    />
  );
}
