import '@mantine/core/styles.css';
import { useViewportSize } from '@mantine/hooks';
import { type ComponentType, useEffect, useState } from 'react';
import { useShallow } from 'zustand/react/shallow';

import { setApiDefaults } from '../App';
import { useLocalState } from '../states/LocalState';

function useSmallViewport() {
  const { height, width } = useViewportSize();
  return width > 0 && (width < 425 || height < 425);
}

// Import both views eagerly (outside React.lazy/Suspense): a lazy component
// always suspends on its first render, and React's Suspense commit-delay
// heuristic can then hold that first commit - and every effect beneath it,
// including locale and layout loading - back by several hundred ms, even
// though the underlying chunk is already cached by the time it's needed.
const desktopViewPromise = import('./DesktopAppView').then((m) => m.default);
const mobileViewPromise = import('./MobileAppView').then((m) => m.default);

// Main App
export default function MainView() {
  const [allowMobile] = useLocalState(
    useShallow((state) => [state.allowMobile])
  );
  const [DesktopView, setDesktopView] = useState<ComponentType | null>(null);
  const [MobileView, setMobileView] = useState<ComponentType | null>(null);

  // Set initial login status
  useEffect(() => {
    try {
      // Local state initialization
      setApiDefaults();
    } catch (e) {
      console.error(e);
    }
  }, []);

  useEffect(() => {
    desktopViewPromise.then((Component) => setDesktopView(() => Component));
    mobileViewPromise.then((Component) => setMobileView(() => Component));
  }, []);

  // 移动端兼容：默认在手机浏览器上直接渲染完整 Web UI（桌面布局），
  // 不再强制跳转到 MobileAppView 提示页。
  // 可选的服务器配置（frontend_settings.mobile_mode）：
  // - 未设置 / 'default' / 'allow-ignore' / 'allow-always'：均直接进入主界面
  // - 'block'：恢复官方默认行为（小屏显示"请使用官方App"拦截页）
  const smallViewport = useSmallViewport();
  const isMobile =
    !allowMobile &&
    window.INVENTREE_SETTINGS.mobile_mode === 'block' &&
    smallViewport;

  const View = isMobile ? MobileView : DesktopView;

  if (!View) {
    return null;
  }

  return <View />;
}
