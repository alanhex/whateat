import { Button } from '@/components/ui';

interface DiscoverButtonProps {
  onClick: () => void;
  isLoading?: boolean;
}

export function DiscoverButton({ onClick, isLoading }: DiscoverButtonProps) {
  return (
    <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-gray-50 via-gray-50 to-transparent safe-bottom">
      <div className="max-w-lg mx-auto">
        <Button
          onClick={onClick}
          isLoading={isLoading}
          fullWidth
          size="lg"
          className="shadow-lg shadow-primary-500/20"
        >
          {isLoading ? 'Finding recipe...' : 'Discover Recipe'}
        </Button>
      </div>
    </div>
  );
}
