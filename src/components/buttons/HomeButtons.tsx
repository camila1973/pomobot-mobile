import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    View,
    ViewStyle,
} from 'react-native';
import { colors, typography, borderRadius, spacing } from '../../theme/colors';

interface HomeButtonProps {
    title: string;
    onPress: () => void;
    icon?: React.ReactNode;
    variant?: 'primary' | 'secondary';
    style?: ViewStyle;
}

export const HomeButton: React.FC<HomeButtonProps> = ({
                                                          title,
                                                          onPress,
                                                          icon,
                                                          variant = 'primary',
                                                          style,
                                                      }) => {
    const buttonStyle = {
        ...styles.homeButton,
        backgroundColor: variant === 'primary' ? colors.primary : colors.primaryContainer,
    };

    const textStyle = {
        ...styles.homeButtonText,
        color: variant === 'primary' ? colors.onPrimary : colors.onPrimaryContainer,
    };

    return (
        <TouchableOpacity
            style={[buttonStyle, style]}
            onPress={onPress}
            activeOpacity={0.8}
        >
            <View style={styles.homeButtonContent}>
                {icon && (
                    <View style={styles.homeButtonIcon}>
                        {icon}
                    </View>
                )}
                <Text style={textStyle}>{title}</Text>
            </View>
        </TouchableOpacity>
    );
};

// Botones específicos del Home
export const PerfilTiempoButton: React.FC<{onPress: () => void}> = ({onPress}) => (
    <HomeButton
        title="Perfil de{'\n'}Tiempo"
        onPress={onPress}
        variant="primary"
        icon={<TimeIcon />}
    />
);

export const TareasRapidasButton: React.FC<{onPress: () => void}> = ({onPress}) => (
    <HomeButton
        title="Tareas{'\n'}Rápidas"
        onPress={onPress}
        variant="secondary"
        icon={<TaskIcon />}
    />
);

// Iconos temporales (los reemplazaremos con iconos reales)
const TimeIcon = () => (
    <View style={[styles.iconPlaceholder, {backgroundColor: colors.onPrimary}]} />
);

const TaskIcon = () => (
    <View style={[styles.iconPlaceholder, {backgroundColor: colors.onPrimaryContainer}]} />
);

const styles = StyleSheet.create({
    homeButton: {
        width: 174,
        height: 75,
        borderRadius: borderRadius.lg,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2, // Sombra en Android
        shadowColor: '#000', // Sombra en iOS
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    homeButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.md,
    },
    homeButtonText: {
        fontSize: 24,
        fontFamily: 'Roboto',
        fontWeight: '400',
        lineHeight: 32,
        textAlign: 'center',
    },
    homeButtonIcon: {
        width: 32,
        height: 32,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconPlaceholder: {
        width: 26.67,
        height: 26.67,
        borderRadius: 4,
    },
});