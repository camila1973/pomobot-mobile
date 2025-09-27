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
    Alert,
} from 'react-native';
import { TextInput } from 'react-native-paper';
import { colors, typography, spacing, borderRadius } from '../../theme/colors';

// Obtener dimensiones una sola vez al cargar el módulo
const { width, height } = Dimensions.get('window');
const isTablet = width > 768;
const isSmallPhone = width < 350;

// Importar el logo
const logoImage = require('../../assets/images/logo.png');

interface RegisterScreenProps {
    navigation: any;
}
export const RegisterScreen: React.FC<RegisterScreenProps> = ({ navigation }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
    });
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [errors, setErrors] = useState<{[key: string]: string}>({});


    // Validación del formulario
    const validateForm = () => {
        const newErrors: {[key: string]: string} = {};

        if (!formData.name.trim()) {
            newErrors.name = 'El nombre es requerido';
        }

        if (!formData.email.trim()) {
            newErrors.email = 'El email es requerido';
        } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
            newErrors.email = 'Email inválido';
        }

        if (!formData.password) {
            newErrors.password = 'La contraseña es requerida';
        } else if (formData.password.length < 6) {
            newErrors.password = 'Mínimo 6 caracteres';
        }

        if (formData.password !== formData.confirmPassword) {
            newErrors.confirmPassword = 'Las contraseñas no coinciden';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    // Simular registro
    const handleRegister = async () => {
        if (!validateForm()) {
            return;
        }

        setLoading(true);

        try {
            // Simular llamada a API
            await mockRegisterAPI(formData);

            Alert.alert(
                'Registro exitoso',
                'Tu cuenta ha sido creada correctamente',
                [
                    {
                        text: 'Continuar',
                        onPress: () => {
                            // Navegar al login o a onboarding
                            navigation.navigate('Login' as never);
                        }
                    }
                ]
            );
        } catch (error) {
            Alert.alert('Error', 'No se pudo crear la cuenta. Intenta de nuevo.');
        } finally {
            setLoading(false);
        }
    };

    const handleLogin = () => {
        console.log('Ir a Login');
        navigation.navigate('Login');
    };
    const updateField = (field: string, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        // Limpiar error cuando el usuario empiece a escribir
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: '' }));
        }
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
                {/* Header con logo */}
                <View style={styles.header}>
                    <View style={styles.logoContainer}>
                        <Image
                            source={logoImage}
                            style={styles.logo}
                            resizeMode="contain"
                        />
                    </View>
                    <Text style={styles.title}>Crear Cuenta</Text>
                    <Text style={styles.subtitle}>Únete a Pomobot</Text>
                </View>

                {/* Formulario */}
                <View style={styles.formContainer}>
                    {/* Name Input */}
                    <TextInput
                        label="Nombre completo"
                        value={formData.name}
                        onChangeText={(value) => updateField('name', value)}
                        mode="outlined"
                        autoCapitalize="words"
                        style={styles.input}
                        theme={{
                            colors: {
                                primary: colors.primary,
                                outline: errors.name ? colors.error : colors.onSurfaceVariant,
                            },
                        }}
                        contentStyle={styles.inputContent}
                        error={!!errors.name}
                    />
                    {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

                    {/* Email Input */}
                    <TextInput
                        label="Correo electrónico"
                        value={formData.email}
                        onChangeText={(value) => updateField('email', value)}
                        mode="outlined"
                        keyboardType="email-address"
                        autoCapitalize="none"
                        style={styles.input}
                        theme={{
                            colors: {
                                primary: colors.primary,
                                outline: errors.email ? colors.error : colors.onSurfaceVariant,
                            },
                        }}
                        contentStyle={styles.inputContent}
                        error={!!errors.email}
                    />
                    {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

                    {/* Password Input */}
                    <TextInput
                        label="Contraseña"
                        value={formData.password}
                        onChangeText={(value) => updateField('password', value)}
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
                                outline: errors.password ? colors.error : colors.onSurfaceVariant,
                            },
                        }}
                        contentStyle={styles.inputContent}
                        error={!!errors.password}
                    />
                    {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

                    {/* Confirm Password Input */}
                    <TextInput
                        label="Confirmar contraseña"
                        value={formData.confirmPassword}
                        onChangeText={(value) => updateField('confirmPassword', value)}
                        mode="outlined"
                        secureTextEntry={!showConfirmPassword}
                        right={
                            <TextInput.Icon
                                icon={showConfirmPassword ? "eye-off" : "eye"}
                                onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                            />
                        }
                        style={styles.input}
                        theme={{
                            colors: {
                                primary: colors.primary,
                                outline: errors.confirmPassword ? colors.error : colors.onSurfaceVariant,
                            },
                        }}
                        contentStyle={styles.inputContent}
                        error={!!errors.confirmPassword}
                    />
                    {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}
                </View>

                {/* Botones */}
                <View style={styles.buttonsContainer}>
                    {/* Botón Register Principal */}
                    <TouchableOpacity
                        style={[styles.primaryButton, loading && styles.buttonDisabled]}
                        onPress={handleRegister}
                        disabled={loading}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.primaryButtonText}>
                            {loading ? 'Creando cuenta...' : 'Crear Cuenta'}
                        </Text>
                    </TouchableOpacity>

                    {/* Botón Login Secundario */}
                    <TouchableOpacity
                        style={styles.secondaryButton}
                        onPress={handleLogin}
                        activeOpacity={0.8}
                    >
                        <Text style={styles.secondaryButtonText}>¿Ya tienes cuenta? Inicia sesión</Text>
                    </TouchableOpacity>
                </View>

                {/* Footer */}
                <View style={styles.footer}>
                    <Text style={styles.footerText}>
                        Al registrarte, aceptas nuestros términos y condiciones
                    </Text>
                </View>
            </ScrollView>
        </KeyboardAvoidingView>
    );
};

// Función mock para simular registro
const mockRegisterAPI = async (userData: any) => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            // Simular validación de email duplicado
            const existingEmails = ['test@test.com', 'admin@pomobot.com'];

            if (existingEmails.includes(userData.email.toLowerCase())) {
                reject(new Error('Email ya registrado'));
                return;
            }

            // Simular éxito
            const newUser = {
                id: Date.now().toString(),
                name: userData.name,
                email: userData.email,
                createdAt: new Date().toISOString(),
            };

            // Aquí podrías guardar en AsyncStorage
            console.log('Usuario creado:', newUser);
            resolve(newUser);
        }, 2000);
    });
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
        marginTop: height * 0.06,
        marginBottom: height * 0.04,
    },
    logoContainer: {
        width: isTablet ? 140 : isSmallPhone ? 80 : 100,
        height: isTablet ? 140 : isSmallPhone ? 80 : 100,
        borderRadius: isTablet ? 70 : isSmallPhone ? 40 : 50,
        backgroundColor: colors.primaryContainer,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: spacing.md,
        elevation: 4,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    logo: {
        width: isTablet ? 100 : isSmallPhone ? 60 : 80,
        height: isTablet ? 100 : isSmallPhone ? 60 : 80,
    },
    title: {
        fontSize: isTablet ? 32 : isSmallPhone ? 24 : 28,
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
        marginBottom: spacing.lg,
        maxWidth: isTablet ? 400 : '100%',
        alignSelf: 'center',
        width: '100%',
    },
    input: {
        marginBottom: spacing.xs,
        backgroundColor: colors.surface,
        height: isTablet ? 64 : 56,
    },
    inputContent: {
        fontSize: isTablet ? 18 : 16,
        fontFamily: 'Roboto',
    },
    errorText: {
        color: colors.error,
        fontSize: 12,
        marginBottom: spacing.sm,
        marginLeft: spacing.md,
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
        backgroundColor: 'transparent',
        height: isTablet ? 48 : 40,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    secondaryButtonText: {
        color: colors.primary,
        fontSize: isTablet ? 16 : 14,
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