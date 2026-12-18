/**
 * Copyright Zendesk, Inc.
 *
 * Use of this source code is governed under the Apache License, Version 2.0
 * found at http://www.apache.org/licenses/LICENSE-2.0.
 */

import React from 'react';
import { useSelection } from './useSelection';
import { ISelectionContainerProps } from './types';

export const SelectionContainer: React.FC<ISelectionContainerProps<any>> = ({
  children,
  render = children,
  ...options
}) => <>{render!(useSelection(options))}</>;
