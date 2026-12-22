/**
 * Copyright Zendesk, Inc.
 *
 * Use of this source code is governed under the Apache License, Version 2.0
 * found at http://www.apache.org/licenses/LICENSE-2.0.
 */

import React, { useRef } from 'react';

import { useFocusVisible, IUseFocusVisibleProps } from './useFocusVisible';

export interface IFocusVisibleContainerProps extends Omit<IUseFocusVisibleProps, 'scope'> {
  /**
   * A render prop function which receives a `ref`.
   * Structural so the ref can be forwarded to JSX on React 16 through 19.
   */
  render?: (options: { ref: { readonly current: HTMLDivElement | null } }) => React.ReactNode;
  /** A children render prop function which receives a `ref` */
  children?: (options: { ref: { readonly current: HTMLDivElement | null } }) => React.ReactNode;
}

export const FocusVisibleContainer: React.FunctionComponent<IFocusVisibleContainerProps> = ({
  children,
  render = children,
  ...options
}) => {
  const scopeRef = useRef<HTMLDivElement>(null);

  useFocusVisible({ scope: scopeRef, ...options });

  return <>{render!({ ref: scopeRef }) as React.ReactElement}</>;
};
