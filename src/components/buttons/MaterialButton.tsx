import React from 'react';
import {
    TouchableOpacity,
    Text,
    StyleSheet,
    ViewStyle,
    TextStyle,
    View,
} from 'react-native';
import { colors, typography, borderRadius, spacing } from '../../theme/colors';

interface MaterialButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'small' | 'medium' | 'large';
    icon?: React.ReactNode;
    disabled?: boolean;
    fullWidth?: boolean;
    style?: ViewStyle;
}

export const MaterialButton: React.FC<MaterialButtonProps> = ({
                                                                  title,
                                                                  onPress,
                                                                  variant = 'primary',
                                                                  size = 'medium',
                                                                  icon,
                                                                  disabled = false,
                                                                  fullWidth = false,
                                                                  style,
                                                              }) => {
    const getButtonStyle = (): ViewStyle => {
        const baseStyle: ViewStyle = {
            borderRadius: borderRadius.md,
            justifyContent: 'center',
            alignItems: 'center',
            flexDirection: 'row',
        };

        // Variantes de color
        switch (variant) {
            case 'primary':
                baseStyle.backgroundColor = colors.primary;
                break;
            case 'secondary':
                baseStyle.backgroundColor = colors.secondaryContainer;
                break;
            case 'outline':
                baseStyle.backgroundColor = 'transparent';
                baseStyle.borderWidth = 1;
                baseStyle.borderColor = colors.primary;
                break;
        }

        // Tamaños
        switch (size) {
            case 'small':
                baseStyle.paddingVertical = spacing.sm;
                baseStyle.paddingHorizontal = spacing.md;
                baseStyle.height = 40;
                break;
            case 'medium':
                baseStyle.paddingVertical = spacing.md;
                baseStyle.paddingHorizontal = spacing.lg;
                baseStyle.height = 60;
                break;
            case 'large':
                baseStyle.paddingVertical = spacing.xl;
                baseStyle.paddingHorizontal = spacing.xxl;
                baseStyle.height = 75;
                baseStyle.borderRadius = borderRadius.lg;
                break;
        }

        if (fullWidth) {
            baseStyle.flex = 1;
        }

        if (disabled) {
            baseStyle.opacity = 0.6;
        }

        return baseStyle;
    };

    const getTextStyle = (): TextStyle => {
        const baseStyle: TextStyle = {
            ...typography.button,
            textAlign: 'center',
        };

        // Color del texto según variante
        switch (variant) {
            case 'primary':
                baseStyle.color = colors.onPrimary;
                break;
            case 'secondary':
                baseStyle.color = colors.onSecondaryContainer;
                break;
            case 'outline':
                baseStyle.color = colors.primary;
                break;
        }

        // Tamaño del texto
        if (size === 'large') {
            baseStyle.fontSize = 24;
            baseStyle.lineHeight = 32;
            baseStyle.fontWeight = '400';
        }

        return baseStyle;
    };

    return (
        <TouchableOpacity
            style={[getButtonStyle(), style]}
            onPress={onPress}
            disabled={disabled}
            activeOpacity={0.8}
        >
            <View style={styles.content}>
                {icon && <View style={styles.icon}>{icon}</View>}
                <Text style={getTextStyle()}>{title}</Text>
            </View>
        </TouchableOpacity>
    );
};

// Botones específicos basados en tu Figma
export const ConfigurarDespuesButton: React.FC<{onPress: () => void}> = ({onPress}) => (
    <MaterialButton
        title="Configurar después"
        onPress={onPress}
        variant="secondary"
        size="medium"
        fullWidth
    />
);

export const PermitirTodoButton: React.FC<{onPress: () => void}> = ({onPress}) => (
    <MaterialButton
        title="Permitir todo"
        onPress={onPress}
        variant="primary"
        size="medium"
        fullWidth
    />
);

export const ComenzarPomodoroButton: React.FC<{onPress: () => void}> = ({onPress}) => (
    <MaterialButton
        title="Comenzar pomodoro"
        onPress={onPress}
        variant="primary"
        size="medium"
        fullWidth
        icon={<PlayIcon />}
    />
);

// Iconos simples (luego reemplazaremos con react-native-vector-icons)
const PlayIcon = () => (
    <View style={{
        width: 24,
        height: 24,
        backgroundColor: colors.onPrimary,
        marginRight: spacing.sm,
        // Aquí irá el ícono real
    }} />
);

const styles = StyleSheet.create({
    content: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: spacing.sm,
    },
    icon: {
        marginRight: spacing.sm,
    },
});