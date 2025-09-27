// src/screens/main/PomodoroScreen.tsx
import React, { useState, useEffect } from 'react';
import {
    View,
    Text,
    StyleSheet,
    Dimensions,
    TouchableOpacity,
    StatusBar,
    SafeAreaView,
    Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, borderRadius } from '../theme/colors';

const { width, height } = Dimensions.get('window');

interface PomodoroScreenProps {
    navigation: any;
}

export const PomodoroScreen: React.FC<PomodoroScreenProps> = ({ navigation }) => {
    const [timeLeft, setTimeLeft] = useState(25); // 25 segundos en lugar de 25 * 60
    const [isRunning, setIsRunning] = useState(false);
    const [currentSession, setCurrentSession] = useState(1);
    const [isWorkSession, setIsWorkSession] = useState(true);
    const [totalSessions] = useState(4);

    useEffect(() => {
        let interval: NodeJS.Timeout;

        if (isRunning && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(time => time - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            // Sesión completada
            handleSessionComplete();
        }

        return () => clearInterval(interval);
    }, [isRunning, timeLeft]);

    const handleSessionComplete = () => {
        setIsRunning(false);

        if (isWorkSession) {
            // Completó trabajo, ahora descanso
            Alert.alert(
                '¡Sesión completada!',
                'Has terminado tu sesión de trabajo. Tómate un descanso de 5 minutos.',
                [
                    {
                        text: 'Iniciar descanso',
                        onPress: () => {
                            setIsWorkSession(false);
                            setTimeLeft(5 * 60); // 5 minutos de descanso
                        }
                    }
                ]
            );
        } else {
            // Completó descanso, siguiente sesión de trabajo
            if (currentSession < totalSessions) {
                Alert.alert(
                    '¡Descanso terminado!',
                    `Comencemos la sesión ${currentSession + 1} de ${totalSessions}.`,
                    [
                        {
                            text: 'Iniciar trabajo',
                            onPress: () => {
                                setIsWorkSession(true);
                                setCurrentSession(prev => prev + 1);
                                setTimeLeft(25 * 60); // 25 minutos de trabajo
                            }
                        }
                    ]
                );
            } else {
                Alert.alert(
                    '¡Felicitaciones!',
                    'Has completado todas las sesiones de Pomodoro. ¡Excelente trabajo!',
                    [
                        {
                            text: 'Ver estadísticas',
                            onPress: () => {
                                resetTimer();
                                navigation.navigate('Statistics');
                            }
                        }
                    ]
                );
            }
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handlePlayPause = () => {
        setIsRunning(!isRunning);
    };

    const resetTimer = () => {
        setIsRunning(false);
        setTimeLeft(25); // 25 segundos
        setCurrentSession(1);
        setIsWorkSession(true);
    };

    const handleStop = () => {
        Alert.alert(
            'Terminar sesión',
            '¿Estás seguro que deseas terminar la sesión actual? Se perderá el progreso.',
            [
                {
                    text: 'Continuar',
                    style: 'cancel',
                },
                {
                    text: 'Terminar',
                    style: 'destructive',
                    onPress: () => {
                        resetTimer();
                        navigation.navigate('Statistics');
                    }
                }
            ]
        );
    };

    const handleBack = () => {
        if (isRunning) {
            Alert.alert(
                'Sesión en progreso',
                '¿Deseas salir? Se pausará el timer.',
                [
                    {
                        text: 'Cancelar',
                        style: 'cancel',
                    },
                    {
                        text: 'Salir',
                        onPress: () => {
                            setIsRunning(false);
                            navigation.goBack();
                        }
                    }
                ]
            );
        } else {
            navigation.goBack();
        }
    };

    const getProgress = () => {
        const totalTime = isWorkSession ? 25 : 5; // 25 segundos trabajo, 5 segundos descanso
        return ((totalTime - timeLeft) / totalTime) * 100;
    };

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar
                barStyle="dark-content"
                backgroundColor={colors.background}
                translucent={false}
            />

            {/* Header */}
            <View style={styles.header}>
                <TouchableOpacity
                    style={styles.backButton}
                    onPress={handleBack}
                    activeOpacity={0.7}
                >
                    <Icon name="arrow-back" size={24} color={colors.onBackground} />
                </TouchableOpacity>

                <View style={styles.headerContent}>
                    <Text style={styles.sessionTitle}>
                        Sesión {currentSession} de {totalSessions} • {isWorkSession ? 'Trabajo' : 'Descanso'}
                    </Text>
                    <Text style={styles.sessionSubtitle}>
                        {isWorkSession ? 'Mantén el enfoque' : 'Tómate un descanso'}
                    </Text>
                </View>

                <View style={styles.headerSpacer} />
            </View>

            {/* Timer Circle */}
            <View style={styles.timerContainer}>
                <View style={styles.timerCircle}>
                    <Text style={styles.timerText}>{formatTime(timeLeft)}</Text>
                </View>
            </View>

            {/* Progress Bar */}
            <View style={styles.progressContainer}>
                <View style={styles.progressBackground}>
                    <View
                        style={[
                            styles.progressFill,
                            { width: `${getProgress()}%` }
                        ]}
                    />
                </View>
            </View>

            {/* Control Buttons */}
            <View style={styles.controlsContainer}>
                <TouchableOpacity
                    style={styles.controlButton}
                    onPress={handlePlayPause}
                    activeOpacity={0.7}
                >
                    <Icon
                        name={isRunning ? "pause" : "play-arrow"}
                        size={28}
                        color={colors.onSurfaceVariant}
                    />
                    <Text style={styles.controlLabel}>
                        {isRunning ? "Pause" : "Play"}
                    </Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.controlButton}
                    onPress={handleStop}
                    activeOpacity={0.7}
                >
                    <Icon name="stop" size={28} color={colors.onSurfaceVariant} />
                    <Text style={styles.controlLabel}>Stop</Text>
                </TouchableOpacity>
            </View>

            {/* Bottom Navigation */}
            <View style={styles.bottomNavigation}>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
                    <Icon name="home" size={35} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="timer" size={35} color={colors.onBackground} />
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Tasks')}
                >
                    <Icon name="assignment" size={35} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Statistics')}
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
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 24,
        paddingTop: 60, // Más espacio desde la cámara
        marginBottom: 40,
    },
    backButton: {
        padding: 8,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerContent: {
        flex: 1,
        alignItems: 'center',
    },
    headerSpacer: {
        width: 40,
    },
    sessionTitle: {
        fontSize: 25,
        fontWeight: '700',
        color: '#6B5CE7', // Color intermedio del degradado
        fontFamily: 'Inter',
        lineHeight: 20,
        letterSpacing: 0.6,
        marginBottom: 5,
        textAlign: 'center',
        // Simular degradado con sombras
        textShadowColor: 'rgba(102, 126, 234, 0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
    sessionSubtitle: {
        fontSize: 14,
        color: colors.onSurfaceVariant,
        fontFamily: 'Roboto',
        textAlign: 'center',
    },
    timerContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 60,
    },
    timerCircle: {
        width: 280,
        height: 280,
        borderRadius: 140,
        backgroundColor: colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 10,
        shadowColor: colors.primary,
        shadowOffset: {
            width: 0,
            height: 10,
        },
        shadowOpacity: 0.3,
        shadowRadius: 20,
        // Gradiente simulado con sombras
        borderWidth: 0,
    },
    timerText: {
        fontSize: 48,
        fontWeight: '700',
        color: colors.onPrimary,
        fontFamily: 'Inter',
        letterSpacing: -2,
    },
    progressContainer: {
        paddingHorizontal: 40,
        marginBottom: 40,
    },
    progressBackground: {
        height: 8,
        backgroundColor: colors.surfaceVariant,
        borderRadius: 4,
        overflow: 'hidden',
    },
    progressFill: {
        height: '100%',
        backgroundColor: colors.primary,
        borderRadius: 4,
    },
    controlsContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 40,
        marginBottom: 60,
        backgroundColor: colors.surfaceVariant,
        marginHorizontal: 40,
        borderRadius: 80,
        paddingVertical: 8,
        gap: 40,
    },
    controlButton: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 12,
        paddingHorizontal: 20,
        minWidth: 80,
    },
    controlLabel: {
        fontSize: 12,
        fontWeight: '500',
        color: colors.onSurfaceVariant,
        fontFamily: 'Roboto',
        marginTop: 4,
        letterSpacing: 0.5,
    },
    bottomNavigation: {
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

export default PomodoroScreen;