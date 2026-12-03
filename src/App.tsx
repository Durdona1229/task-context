import { useState } from 'react';
import { data, IItem } from './data';
import { ThemeProvider, useTheme } from './Context';
import './styles.css';

type Theme = 'light' | 'dark';

// Обертка App, которая создает провайдер
export function App() {
    const [currentTheme, setCurrentTheme] = useState<Theme>('light');

    function changeTheme() {
        setCurrentTheme(currentTheme === 'light' ? 'dark' : 'light');
    }

    return (
        <ThemeProvider theme={currentTheme}>
            <AppContent changeTheme={changeTheme} currentTheme={currentTheme} />
        </ThemeProvider>
    );
}

// Внутренний компонент, который использует контекст для отображения
function AppContent({
    changeTheme,
    currentTheme,
}: {
    changeTheme: () => void;
    currentTheme: Theme;
}) {
    // Берем тему из контекста (для применения класса)
    const theme = useTheme();
    const className = `app app_${theme}`;

    return (
        <div className={className}>
            <button onClick={changeTheme}>Toggle theme</button>
            <List data={data} />
        </div>
    );
}

// Компонент List больше не принимает theme, он берет её из контекста внутри ListItem
function List(props: { data: IItem[] }) {
    return (
        <div>
            {props.data.map((item) => (
                <ListItem caption={item.name} key={item.id} />
            ))}
        </div>
    );
}

// ListItem берет тему из контекста
function ListItem(props: { caption: string }) {
    const theme = useTheme(); // <-- Получаем тему из контекста
    const className = `listItem listItem_${theme}`;
    return <div className={className}>{props.caption}</div>;
}
