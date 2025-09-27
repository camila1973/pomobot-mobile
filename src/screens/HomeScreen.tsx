import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    Dimensions,
    TouchableOpacity,
    StatusBar,
    SafeAreaView,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import {colors, borderRadius, spacing} from "../theme/colors.ts";

const { width, height } = Dimensions.get('window');

interface HomeScreenProps {
    navigation: any;
}
interface HomeScreenProps {
    navigation: any;
}

interface HomeScreenProps {
    navigation: any;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ navigation }) => {

    const handlePerfilTiempo = () => {
        console.log('Navegar a Perfil de Tiempo');
    };

    const handleTareasRapidas = () => {
        console.log('Navegar a Tareas Rápidas');
        navigation.navigate('Tasks')
    };

    const handleConfiguracion = () => {
        console.log('Navegar a Configuración');
    };

    const handleEstadisticas = () => {
        console.log('Navegar a Estadísticas');
        navigation.navigate('Statistics')
    };

    const handleComenzarPomodoro = () => {
        console.log('Comenzar Pomodoro');
        navigation.navigate('Pomodoro')
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor={colors.background}
                translucent={false}
            />

            <ScrollView
                contentContainerStyle={styles.scrollContent}
                showsVerticalScrollIndicator={false}

            >
                {/* Header */}
                <View style={styles.header}>
                    <TouchableOpacity
                        style={styles.logoutButton}
                        onPress={() => navigation.navigate('Login')}
                        activeOpacity={0.7}
                    >
                        <Icon name="logout" size={24} color={colors.primary} />
                    </TouchableOpacity>

                    <View style={styles.headerContent}>
                        <Text style={styles.welcomeText}> </Text>
                        <Text style={styles.welcomeText}>¡Hola!</Text>
                        <Text style={styles.subtitleText}>¿Listo para ser productivo?</Text>
                        <Text style={styles.welcomeText}> </Text>
                    </View>

                    <View style={styles.headerSpacer} />
                </View>

                {/* Perfil Activo */}
                <View style={styles.activeProfileCard}>
                    <Icon name="person" size={40} color={colors.onSurfaceVariant} />
                    <View style={styles.profileInfo}>
                        <Text style={styles.profileTitle}>Perfil Activo: Pomodoro Clásico</Text>
                        <Text style={styles.profileSubtitle}>25 min trabajo • 5 min descanso</Text>
                    </View>
                </View>

                {/* Botones Grid 2x2 */}
                <View style={styles.actionsGrid}>
                    {/* Fila 1 */}
                    <View style={styles.actionsRow}>
                        <TouchableOpacity
                            style={[styles.actionButton, styles.primaryButton]}
                            onPress={handlePerfilTiempo}
                            activeOpacity={0.8}
                        >
                            <View style={styles.buttonContent}>
                                <Icon name="schedule" size={24} color={colors.onPrimary} />
                                <Text style={[styles.buttonText, styles.primaryText]}>
                                    Perfil de{'\n'}Tiempo
                                </Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.actionButton, styles.secondaryButton]}
                            onPress={handleTareasRapidas}
                            activeOpacity={0.8}
                        >
                            <View style={styles.buttonContent}>
                                <Icon name="assignment" size={24} color={colors.onPrimaryContainer} />
                                <Text style={[styles.buttonText, styles.secondaryText]}>
                                    Tareas{'\n'}Rápidas
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>

                    {/* Fila 2 */}
                    <View style={styles.actionsRow}>
                        <TouchableOpacity
                            style={[styles.actionButton, styles.secondaryButton]}
                            onPress={handleConfiguracion}
                            activeOpacity={0.8}
                        >
                            <View style={styles.buttonContent}>
                                <Icon name="settings" size={24} color={colors.onPrimaryContainer} />
                                <Text style={[styles.buttonText, styles.secondaryText]}>
                                    Configuración
                                </Text>
                            </View>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.actionButton, styles.secondaryButton]}
                            onPress={handleEstadisticas}
                            activeOpacity={0.8}
                        >
                            <View style={styles.buttonContent}>
                                <Icon name="bar-chart" size={24} color={colors.onPrimaryContainer} />
                                <Text style={[styles.buttonText, styles.secondaryText]}>
                                    Estadísticas
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Botón Comenzar Pomodoro */}
                <TouchableOpacity
                    style={styles.pomodoroButton}
                    onPress={handleComenzarPomodoro}
                    activeOpacity={0.8}
                >
                    <View style={styles.pomodoroButtonContent}>
                        <Icon name="play-arrow" size={24} color={colors.onPrimary} />
                        <Text style={styles.pomodoroButtonText}>Comenzar pomodoro</Text>
                    </View>
                </TouchableOpacity>
            </ScrollView>

            {/* Bottom Navigation */}
            <View style={styles.bottomNavigation}>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="home" size={35} color={colors.onBackground} />
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Pomodoro')}
                    activeOpacity={0.7}
                >
                    <Icon name="timer" size={35} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Tasks')}
                    activeOpacity={0.7}
                >
                    <Icon name="assignment" size={35} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Statistics')}
                    activeOpacity={0.7}
                >
                    <Icon name="bar-chart" size={35} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 80, // Más espacio superior para evitar la cámara
        paddingBottom: 100,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 24,
        paddingHorizontal: 4,
    },
    logoutButton: {
        padding: 8,
        borderRadius: 12,
        backgroundColor: colors.errorContainer,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerContent: {
        flex: 1,
        alignItems: 'center',
    },
    headerSpacer: {
        width: 50, // Mismo ancho que el botón para centrar el contenido
    },
    welcomeText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: colors.primary,
        fontFamily: 'Roboto',
        marginBottom: 4,
    },
    subtitleText: {
        fontSize: 16,
        color: colors.onSurfaceVariant,
        fontFamily: 'Roboto',
    },
    activeProfileCard: {
        backgroundColor: colors.surfaceVariant,
        borderRadius: 16,
        padding: 20, // Más padding
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 24,
        minHeight: 60, // Altura mínima más grande
    },
    profileInfo: {
        flex: 1,
        marginLeft: 12,
    },
    profileTitle: {
        fontSize: 16, // Un poco más grande
        fontWeight: '500',
        color: colors.onSurface,
        fontFamily: 'Roboto',
        marginBottom: 4, // Más espacio
    },
    profileSubtitle: {
        fontSize: 14, // Un poco más grande
        color: colors.onSurfaceVariant,
        fontFamily: 'Roboto',
    },
    actionsGrid: {
        marginBottom: 32,
    },
    actionsRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 16,
        gap: 16,
    },
    actionButton: {
        flex: 1,
        height: 90,
        borderRadius: 28,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    primaryButton: {
        backgroundColor: colors.primary,
    },
    secondaryButton: {
        backgroundColor: colors.primaryContainer,
    },
    buttonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 8,
        paddingHorizontal: 16,
        paddingVertical: 12,
        flex: 1,
    },
    buttonText: {
        fontSize: 16,
        fontFamily: 'Roboto',
        fontWeight: '400',
        lineHeight: 20,
        textAlign: 'center',
    },
    primaryText: {
        color: colors.onPrimary,
    },
    secondaryText: {
        color: colors.onPrimaryContainer,
    },
    pomodoroButton: {
        backgroundColor: colors.primary,
        borderRadius: 16,
        height: 60,
        justifyContent: 'center',
        alignItems: 'center',
        marginHorizontal: 'auto',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    pomodoroButtonContent: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 18,
        paddingHorizontal: 24,
        paddingVertical: 16,
    },
    pomodoroButtonText: {
        color: colors.onPrimary,
        fontSize: 16,
        fontFamily: 'Roboto',
        fontWeight: '500',
        lineHeight: 24,
        letterSpacing: 0.15,
    },
    bottomNavigation: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 80,
        backgroundColor: colors.surface,
        flexDirection: 'row',
        justifyContent: 'space-around',
        alignItems: 'center',
        paddingBottom: 20,
        borderTopWidth: 1,
        borderTopColor: colors.surfaceVariant,
    },
    navItem: {
        padding: 8,
    },
});