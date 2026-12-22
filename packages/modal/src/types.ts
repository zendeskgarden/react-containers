/**
 * Copyright Zendesk, Inc.
 *
 * Use of this source code is governed under the Apache License, Version 2.0
 * found at http://www.apache.org/licenses/LICENSE-2.0.
 */

import { HTMLProps, KeyboardEvent, MouseEvent, ReactNode } from 'react';

export interface IUseModalProps<T = Element> {
  /** Handles close actions */
  onClose?: (event: KeyboardEvent | MouseEvent) => void;
  /**
   * Provides ref access to the underlying dialog element.
   * Structural so the ref can be forwarded to JSX on React 16 through 19.
   */
  modalRef: { readonly current: T | null };
  /** Prefixes IDs for modal elements */
  idPrefix?: string;
  /** Directs keyboard focus to the modal on mount */
  focusOnMount?: boolean;
  /** Returns keyboard focus to the element that triggered the modal */
  restoreFocus?: boolean;
  /** Sets the environment where the modal is rendered */
  environment?: Document;
  /**
   * Closes the modal when focus moves outside the dialog element.
   * Set to `true` only for non-modal popovers (e.g. `TooltipDialog`)
   * where light-dismiss on focus loss is intentional.
   */
  closeOnBlur?: boolean;
}

export interface IUseModalReturnValue {
  getBackdropProps: <T extends Element>(props?: HTMLProps<T>) => HTMLProps<T>;
  getModalProps: <T extends Element>(
    props?: Omit<HTMLProps<T>, 'role'> & {
      role?: 'dialog' | null;
    }
  ) => HTMLProps<T>;
  getTitleProps: <T extends Element>(props?: HTMLProps<T>) => HTMLProps<T>;
  getContentProps: <T extends Element>(props?: HTMLProps<T>) => HTMLProps<T>;
  getCloseProps: <T extends Element>(
    props: Omit<HTMLProps<T>, 'aria-label'> & {
      'aria-label': NonNullable<HTMLProps<T>['aria-label']>;
    }
  ) => HTMLProps<T>;
  closeModal?: IUseModalProps['onClose'];
}

export interface IModalContainerProps<T = Element> extends IUseModalProps<T> {
  /**
   * Provides modal render prop functions
   *
   * @param {function} [options.getBackdropProps] Backdrop props getter
   * @param {function} [options.getModalProps] Modal dialog props getter
   * @param {function} [options.getCloseProps] Modal close button props getter
   * @param {function} [options.getTitleProps] Modal title props getter
   * @param {function} [options.getContentProps] Modal content props getter
   */
  render?: (options: {
    getBackdropProps: IUseModalReturnValue['getBackdropProps'];
    getModalProps: IUseModalReturnValue['getModalProps'];
    getCloseProps: IUseModalReturnValue['getCloseProps'];
    getTitleProps: IUseModalReturnValue['getTitleProps'];
    getContentProps: IUseModalReturnValue['getContentProps'];
    closeModal?: IUseModalReturnValue['closeModal'];
  }) => ReactNode;
  /** @ignore */
  children?: (options: IUseModalReturnValue) => ReactNode;
}
