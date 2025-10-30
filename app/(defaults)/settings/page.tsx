import { Metadata } from 'next';
import React from 'react';

import ComponentsSettingsTabs from '@/components/dashboard/components-settings-tabs';

export const metadata: Metadata = {
  title: 'Settings',
};

const Settings = () => {
  return <ComponentsSettingsTabs />;
};

export default Settings;
