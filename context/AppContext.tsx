import { createContext, useContext } from 'react';

export type Language = 'en' | 'ja';

interface AppContextValue {
    darkMode: boolean;
    setDarkMode: (darkMode: boolean) => void;
    language: Language;
    setLanguage: (language: Language) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function useAppContext(): AppContextValue {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within AppContext.Provider');
    }
    return context;
}

export default AppContext;
