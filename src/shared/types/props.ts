import type { ReactNode } from 'react';

export interface ModalProps {
    state: boolean;
    toggleModal(): void;
    children?: ReactNode;
}
