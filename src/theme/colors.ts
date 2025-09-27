
export const colors = {
    // Colores principales extraídos del Figma
    primary: '#6750A4',           // Morado principal
    onPrimary: '#FFFFFF',         // Texto sobre primario
    primaryContainer: '#E8DEF8',  // Contenedor primario claro
    onPrimaryContainer: '#4F378A', // Texto sobre contenedor primario

    secondary: '#625B71',         // Secundario
    onSecondary: '#FFFFFF',       // Texto sobre secundario
    secondaryContainer: '#E8DEF8', // Contenedor secundario
    onSecondaryContainer: '#4A4459', // Texto sobre contenedor secundario

    // Colores de superficie y fondo
    surface: '#FFFFFF',
    onSurface: '#1D1B20',
    surfaceVariant: '#E7E0EC',
    onSurfaceVariant: '#49454F',

    // Colores de estado
    error: '#BA1A1A',
    onError: '#FFFFFF',
    errorContainer: '#FFDAD6',
    onErrorContainer: '#410002',

    // Colores adicionales para Pomodoro
    success: '#4CAF50',
    warning: '#FF9800',
    info: '#2196F3',

    // Fondos
    background: '#FFFBFE',
    onBackground: '#1D1B20',
};

export const typography = {
    // Basado en los ejemplos del Figma
    button: {
        fontSize: 16,
        fontFamily: 'Roboto',
        fontWeight: '500' as const,
        lineHeight: 24,
        letterSpacing: 0.15,
    },
    headline: {
        fontSize: 24,
        fontFamily: 'Roboto',
        fontWeight: '400' as const,
        lineHeight: 32,
    },
    body: {
        fontSize: 16,
        fontFamily: 'Roboto',
        fontWeight: '400' as const,
        lineHeight: 24,
        letterSpacing: 0.15,
    },
};
export default typography

export const spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
};

export const borderRadius = {
    sm: 8,
    md: 16,
    lg: 28,
};