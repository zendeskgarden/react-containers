/**
 * Copyright Zendesk, Inc.
 *
 * Use of this source code is governed under the Apache License, Version 2.0
 * found at http://www.apache.org/licenses/LICENSE-2.0.
 */

import React from 'react';
import { renderToString } from 'react-dom/server';
import { hydrateRoot } from 'react-dom/client';
import { act, renderHook } from '@testing-library/react';
import { useId } from './useId';

const IdComponent = ({ id }: { id?: string }) => <div data-id={useId(id)} />;

describe('useId()', () => {
  const consoleError = console.error;

  beforeEach(() => {
    // filter @reach/auto-id useLayoutEffect console errors
    console.error = jest.fn();
  });

  it('generates SSR ID', () => {
    const html = renderToString(<IdComponent />);
    /* React's `useId` output differs by version; only the fallback has the `id:` prefix */
    const expected = Object.hasOwn(React, 'useId')
      ? /data-id="(?!id:)[^"]+"/u
      : /data-id="id:\d+"/u;

    expect(html).toMatch(expected);
  });

  it('generates CSR ID', () => {
    const container = document.createElement('div');

    container.innerHTML = renderToString(<IdComponent />);

    const serverId = container.firstElementChild?.getAttribute('data-id');
    let root: ReturnType<typeof hydrateRoot> | undefined;

    act(() => {
      root = hydrateRoot(container, <IdComponent />);
    });

    expect(serverId).toBeTruthy();
    expect(container.firstElementChild).toHaveAttribute('data-id', serverId);

    act(() => root?.unmount());
  });

  it('accepts an ID', () => {
    const { result } = renderHook(() => useId('test'));

    expect(result.current).toBe('test');
  });

  afterEach(() => {
    console.error = consoleError;
  });
});
