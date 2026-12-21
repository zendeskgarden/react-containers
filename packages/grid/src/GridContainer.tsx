/**
 * Copyright Zendesk, Inc.
 *
 * Use of this source code is governed under the Apache License, Version 2.0
 * found at http://www.apache.org/licenses/LICENSE-2.0.
 */

import React from 'react';
import { useGrid } from './useGrid';
import { IGridContainerProps } from './types';

export const GridContainer: React.FC<IGridContainerProps> = ({
  children,
  render = children,
  ...options
}) => <>{render!(useGrid(options))}</>;
