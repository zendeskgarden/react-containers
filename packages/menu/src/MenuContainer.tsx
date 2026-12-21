/**
 * Copyright Zendesk, Inc.
 *
 * Use of this source code is governed under the Apache License, Version 2.0
 * found at http://www.apache.org/licenses/LICENSE-2.0.
 */

import React from 'react';
import { useMenu } from './useMenu';
import { IMenuContainerProps } from './types';

export const MenuContainer: React.FC<IMenuContainerProps<any, any>> = props => {
  const { children, render = children, ...options } = props;

  return <>{render!(useMenu(options))}</>;
};
