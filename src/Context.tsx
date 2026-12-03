import { createContext, useContext, ReactNode } from 'react';

// Определяем тип темы, как в задании
type Theme = 'light' | 'dark';

// Создаем контекст. По умолчанию передаем 'light'.
// В качестве значения будет только сама тема (строка).
const ThemeContext = createContext<Theme>('light');

// Компонент ThemeProvider принимает проп theme и children
export function ThemeProvider({
    theme,
    children,
}: {
    theme: Theme;
    children: ReactNode;
}) {
    return (
        <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
    );
}

// Хук для получения темы из контекста
export function useTheme() {
    return useContext(ThemeContext);
}
