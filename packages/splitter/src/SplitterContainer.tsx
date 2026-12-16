/**
 * Copyright Zendesk, Inc.
 *
 * Use of this source code is governed under the Apache License, Version 2.0
 * found at http://www.apache.org/licenses/LICENSE-2.0.
 */

import React from 'react';
import { useSplitter } from './useSplitter';
import { ISplitterContainerProps } from './types';

export const SplitterContainer: React.FC<ISplitterContainerProps> = ({
  children,
  render = children,
  ...options
}) => <>{render!(useSplitter(options))}</>;
