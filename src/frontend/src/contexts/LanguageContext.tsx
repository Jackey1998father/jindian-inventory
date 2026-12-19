import { i18n } from '@lingui/core';
import { I18nProvider } from '@lingui/react';
import { LoadingOverlay, Text } from '@mantine/core';
import { type JSX, useEffect, useState } from 'react';

import { useStoredTableState } from '@lib/states/StoredTableState';
import { api } from '../App';
import { markLocaleReady } from '../functions/localeReady';
import { fetchGlobalStates } from '../states/states';

export const defaultLocale = 'zh_Hans';

let localeLoad: Promise<void> | undefined;

function loadChinese() {
  localeLoad ??= import('../locales/zh_Hans/messages')
    .then(({ messages }) => {
      i18n.loadAndActivate({ locale: defaultLocale, messages });
      document.documentElement.lang = 'zh-CN';

      if (api.defaults.headers.common['Accept-Language'] !== 'zh-hans') {
        api.defaults.headers.common['Accept-Language'] = 'zh-hans';
        useStoredTableState.getState().clearTableColumnNames();
        void fetchGlobalStates(true);
      }

      markLocaleReady();
    })
    .catch((error) => {
      localeLoad = undefined;
      throw error;
    });
  return localeLoad;
}

export function LanguageContext({
  children
}: Readonly<{ children: JSX.Element }>) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading');

  useEffect(() => {
    let mounted = true;
    loadChinese()
      .then(() => {
        if (mounted) setState('loaded');
      })
      .catch((error) => {
        console.error(error);
        if (mounted) setState('error');
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (state === 'loading') return <LoadingOverlay visible />;
  if (state === 'error')
    return <Text role='alert'>中文资源加载失败，请刷新页面重试。</Text>;
  return <I18nProvider i18n={i18n}>{children}</I18nProvider>;
}
