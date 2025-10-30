import { Metadata } from 'next';
import React from 'react';

import ComponentsAuthLogin from '@/components/auth/components-login';

export const metadata: Metadata = {
  title: 'Log In',
};

const AuthLogin = () => {
  return <ComponentsAuthLogin />;
};

export default AuthLogin;
