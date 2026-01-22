import { AllergenType } from '@/types';
import { ALLERGEN_LABELS } from '@/constants/allergens.constants';
import { Alert } from '@/components/ui';

interface AllergenBannerProps {
  matchedAllergens: AllergenType[];
  onDismiss?: () => void;
}

export function AllergenBanner({ matchedAllergens, onDismiss }: AllergenBannerProps) {
  if (matchedAllergens.length === 0) {
    return null;
  }

  const allergenNames = matchedAllergens.map((a) => ALLERGEN_LABELS[a]).join(', ');

  return (
    <Alert
      variant="warning"
      title="Allergen Warning"
      onClose={onDismiss}
      className="mx-4 mt-4"
    >
      This recipe contains ingredients you've marked as allergens:{' '}
      <strong>{allergenNames}</strong>
    </Alert>
  );
}
