import { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
  padded?: boolean;
}

export function Container({ children, className = '', padded = true }: ContainerProps) {
  return (
    <div
      className={`
        max-w-lg mx-auto min-h-screen
        ${padded ? 'px-4 pb-8' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

interface PageContainerProps {
  children: ReactNode;
  className?: string;
}

export function PageContainer({ children, className = '' }: PageContainerProps) {
  return (
    <main className={`flex-1 ${className}`}>
      {children}
    </main>
  );
}
