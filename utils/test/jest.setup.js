/**
 * Copyright Zendesk, Inc.
 *
 * Use of this source code is governed under the Apache License, Version 2.0
 * found at http://www.apache.org/licenses/LICENSE-2.0.
 */

import '@testing-library/jest-dom';
/* eslint-disable-next-line */
import { TextEncoder } from 'util';
import { configure } from '@testing-library/react';

/* `react-dom/server` (React 19) requires `MessageChannel`, which jsdom omits.
   Use a timer-based stub so no open handle keeps the test process alive. */
class MessageChannel {
  constructor() {
    this.port1 = { onmessage: null };
    this.port2 = {
      postMessage: data => {
        setTimeout(() => this.port1.onmessage && this.port1.onmessage({ data }), 0);
      }
    };
  }
}

Object.assign(global, { TextEncoder, MessageChannel });

configure({ testIdAttribute: 'data-test-id' });
