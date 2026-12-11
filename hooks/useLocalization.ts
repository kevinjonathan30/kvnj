import { useAppContext } from '@/context/AppContext';
import localization from '@/public/localization/localization.json';

export function useLocalization() {
    const context = useAppContext();
    return localization[context.language];
}
