/**
 * Copyright Zendesk, Inc.
 *
 * Use of this source code is governed under the Apache License, Version 2.0
 * found at http://www.apache.org/licenses/LICENSE-2.0.
 */

import React, { useRef } from 'react';

import { useFocusVisible, IUseFocusVisibleProps } from './useFocusVisible';

export interface IFocusVisibleContainerProps extends Omit<IUseFocusVisibleProps, 'scope'> {
  /** A render prop function which receives a `ref` */
  render?: (options: { ref: React.RefObject<HTMLDivElement> }) => React.ReactNode;
  /** A children render prop function which receives a `ref` */
  children?: (options: { ref: React.RefObject<HTMLDivElement> }) => React.ReactNode;
}

export const FocusVisibleContainer: React.FunctionComponent<IFocusVisibleContainerProps> = ({
  children,
  render = children,
  ...options
}) => {
  const scopeRef = useRef<HTMLDivElement>(null);

  useFocusVisible({ scope: scopeRef, ...options });

  /* The ref is handed to a `ref` prop, so keep the `RefObject<HTMLDivElement>` shape
     that both React 18 and React 19 typings accept there. */
  return <>{render!({ ref: scopeRef as React.RefObject<HTMLDivElement> }) as React.ReactElement}</>;
};
