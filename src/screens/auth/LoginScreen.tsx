// src/screens/auth/LoginScreen.tsx
import React, { useState } from 'react';

import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    KeyboardAvoidingView,
    Platform,
    TouchableOpacity,
    Dimensions,
    Image,
} from 'react-native';
import { TextInput } from 'react-native-paper';
import { colors, typography, spacing, borderRadius } from '../../theme/colors';

// Obtener dimensiones una sola vez al cargar el módulo
const { width, height } = Dimensions.get('window');
const isTablet = width > 768;
const isSmallPhone = width < 350;

// Importar el logo (asegúrate de que el archivo exista en esta ruta)
const logoImage = require('../../assets/images/logo.png');

interface LoginScreenProps {
    navigation: any;
}

export const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleLogin = async () => {
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            console.log('Login exitoso');
            // Navegar a HomeScreen después del login exitoso
            navigation.navigate('Home');
        }, 1500);
    };

    const handleRegister = () => {
        console.log('Ir a Register');
        navigation.navigate('Register');
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        >
            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}
            >
                {/* Header con logo y título */}
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <Image
                            source={logoImage}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>
                    {/*<Text style={styles.title}>Pomobot</Text>*/}
                    {/*<Text style={styles.subtitle}>Tu asistente de productividad</Text>*/}
                </View>

                {/* Formulario */}
                <View style={styles.formContainer}>
                    {/*<Text style={styles.formTitle}> </Text>*/}

                    {/* Email Input */}
                    <TextInput
                        label="Correo electrónico"
                        value={email}
                        onChangeText={setEmail}
                        mode="outlined"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        style={styles.input}
                        theme={{
                            colors: {
                                primary: colors.primary,
                                outline: colors.onSurfaceVariant,
                            },
                        }}
                        contentStyle={styles.inputContent}
                    />

                    {/* Password Input */}
                    <TextInput
                        label="Contraseña"
                        value={password}
                        onChangeText={setPassword}
                        mode="outlined"
                        secureTextEntry={!showPassword}
                        right={
                            <TextInput.Icon
                                icon={showPassword ? "eye-off" : "eye"}
                                onPress={() => setShowPassword(!showPassword)}
                            />
                        }
                        style={styles.input}
                        theme={{
                            colors: {
                                primary: colors.primary,
                                outline: colors.onSurfaceVariant,
                            },
                        }}
                        contentStyle={styles.inputContent}
                    />

                    {/* Forgot Password */}
                    <TouchableOpacity style={styles.forgotPassword}>
                        <Text style={styles.forgotPasswordText}>¿Olvidaste tu contraseña?</Text>
                    </TouchableOpacity>
                </View>

                {/* Botones */}
                <View style={styles.buttonsContainer}>
                    {/* Botón Login Principal */}
                    <TouchableOpacity
                        style={[styles.primaryButton, loading && styles.buttonDisabled]}
                        onPress={handleLogin}
                        disabled={loading}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.primaryButtonText}>
                            {loading ? 'Iniciando sesión...' : 'Iniciar Sesión'}
                        </Text>
                    </TouchableOpacity>

                    {/* Botón Register Secundario */}
                    <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={handleRegister}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.secondaryButtonText}>Crear cuenta nueva</Text>
                    </TouchableOpacity>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Al continuar, aceptas nuestros términos y condiciones
                    </Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: isTablet ? width * 0.15 : width * 0.06,
    },
    header: {
        alignItems: 'center',
        marginTop: height * 0.1,
        marginBottom: height * 0.06,
    },
    logoContainer: {
        width: isTablet ? 280 : isSmallPhone ? 90 : 160,
        height: isTablet ? 280 : isSmallPhone ? 90 : 160,
        borderRadius: isTablet ? 70 : isSmallPhone ? 40 : 50,
        backgroundColor: colors.surface,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.md,
        elevation: 4,
        shadowColor: colors.surface,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    logoEmoji: {
        fontSize: isTablet ? 60 : isSmallPhone ? 30 : 40,
    },
    logo: {
        width: isTablet ? 140 : isSmallPhone ? 120 : 260,
        height: isTablet ? 140 : isSmallPhone ? 120 : 260,
    },
    title: {
        fontSize: isTablet ? 40 : isSmallPhone ? 28 : 32,
        fontWeight: 'bold',
        color: colors.onBackground,
        marginBottom: spacing.xs,
        fontFamily: 'Roboto',
        textAlign: 'center',
    },
    subtitle: {
        fontSize: isTablet ? 18 : 16,
        color: colors.onSurfaceVariant,
        textAlign: 'center',
        fontFamily: 'Roboto',
    },
    formContainer: {
        marginBottom: spacing.xl,
        maxWidth: isTablet ? 400 : '100%',
        alignSelf: 'center',
        width: '100%',
    },
    formTitle: {
        fontSize: isTablet ? 28 : 24,
        fontWeight: '500',
        color: colors.onBackground,
        marginBottom: spacing.lg,
        textAlign: 'center',
        fontFamily: 'Roboto',
    },
    input: {
        marginBottom: spacing.md,
        backgroundColor: colors.surface,
        height: isTablet ? 64 : 56,
    },
    inputContent: {
        fontSize: isTablet ? 18 : 16,
        fontFamily: 'Roboto',
    },
    forgotPassword: {
        alignSelf: 'flex-end',
        marginTop: spacing.xs,
    },
    forgotPasswordText: {
        color: colors.primary,
        fontSize: isTablet ? 16 : 14,
        fontFamily: 'Roboto',
    },
    buttonsContainer: {
        marginBottom: spacing.xl,
        gap: spacing.md,
        maxWidth: isTablet ? 400 : '100%',
        alignSelf: 'center',
        width: '100%',
    },
    primaryButton: {
        backgroundColor: colors.primary,
        height: isTablet ? 64 : 56,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    primaryButtonText: {
        color: colors.onPrimary,
        fontSize: isTablet ? 18 : 16,
        fontWeight: '500',
        fontFamily: 'Roboto',
        letterSpacing: 0.15,
    },
    secondaryButton: {
        backgroundColor: colors.secondaryContainer,
        height: isTablet ? 64 : 56,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    secondaryButtonText: {
        color: colors.onSecondaryContainer,
        fontSize: isTablet ? 18 : 16,
        fontWeight: '500',
        fontFamily: 'Roboto',
        letterSpacing: 0.15,
    },
    buttonDisabled: {
        opacity: 0.6,
    },
    footer: {
        marginTop: 'auto',
        paddingBottom: spacing.lg,
        alignItems: 'center',
    },
    footerText: {
        fontSize: isTablet ? 14 : 12,
        color: colors.onSurfaceVariant,
        textAlign: 'center',
        lineHeight: 16,
        fontFamily: 'Roboto',
    },
});