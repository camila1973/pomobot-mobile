// src/screens/main/StatisticsScreen.tsx
import React, { useState } from 'react';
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
import { colors, spacing, borderRadius } from '../theme/colors';

const { width, height } = Dimensions.get('window');

interface StatisticsScreenProps {
    navigation: any;
}

type TabType = 'today' | 'week' | 'month';

export const StatisticsScreen: React.FC<StatisticsScreenProps> = ({ navigation }) => {
    const [selectedTab, setSelectedTab] = useState<TabType>('today');

    const handleBack = () => {
        navigation.navigate('Home');
    };

    // Datos mockeados para cada período
    const statsData = {
        today: {
            pomodoros: 12,
            totalTime: '5h',
            completedTasks: 8,
            weeklyChart: [
                { day: 'L', pomodoros: 4, active: false },
                { day: 'M', pomodoros: 6, active: false },
                { day: 'X', pomodoros: 8, active: false },
                { day: 'J', pomodoros: 5, active: false },
                { day: 'V', pomodoros: 12, active: true }, // Hoy
                { day: 'S', pomodoros: 0, active: false },
                { day: 'D', pomodoros: 0, active: false },
            ],
            achievements: [
                { title: '¡Excelente día!', description: 'Completaste 12 pomodoros hoy. ¡Tu mejor marca!' }
            ]
        },
        week: {
            pomodoros: 35,
            totalTime: '14h 35m',
            completedTasks: 28,
            weeklyChart: [
                { day: 'L', pomodoros: 4, active: false },
                { day: 'M', pomodoros: 6, active: false },
                { day: 'X', pomodoros: 8, active: false },
                { day: 'J', pomodoros: 5, active: false },
                { day: 'V', pomodoros: 12, active: false },
                { day: 'S', pomodoros: 0, active: false },
                { day: 'D', pomodoros: 0, active: false },
            ],
            achievements: [
                { title: '¡Semana productiva!', description: 'Completaste 35 pomodoros esta semana.' }
            ]
        },
        month: {
            pomodoros: 142,
            totalTime: '59h 10m',
            completedTasks: 95,
            weeklyChart: [
                { day: 'S1', pomodoros: 28, active: false },
                { day: 'S2', pomodoros: 32, active: false },
                { day: 'S3', pomodoros: 45, active: false },
                { day: 'S4', pomodoros: 37, active: true }, // Semana actual
            ],
            achievements: [
                { title: '¡Mes increíble!', description: 'Completaste 142 pomodoros este mes. ¡Sigue así!' }
            ]
        }
    };

    const currentData = statsData[selectedTab];
    const maxPomodoros = Math.max(...currentData.weeklyChart.map(stat => stat.pomodoros));

    const TabButton = ({ type, title, isSelected }: { type: TabType; title: string; isSelected: boolean }) => (
        <TouchableOpacity
            style={[styles.tabButton, isSelected && styles.tabButtonSelected]}
            onPress={() => setSelectedTab(type)}
            activeOpacity={0.7}
        >
            {isSelected && <Icon name="today" size={20} color={colors.onPrimary} />}
            <Text style={[styles.tabText, isSelected && styles.tabTextSelected]}>
                {title}
            </Text>
        </TouchableOpacity>
    );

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
                        style={styles.backButton}
                        onPress={handleBack}
                        activeOpacity={0.7}
                    >
                        <Icon name="arrow-back" size={24} color={colors.onBackground} />
                    </TouchableOpacity>

                    <View style={styles.headerContent}>
                        <Text style={styles.headerTitle}>Estadísticas</Text>
                    </View>

                    <View style={styles.headerSpacer} />
                </View>

                {/* Tabs */}
                <View style={styles.tabsContainer}>
                    <TabButton type="today" title="Hoy" isSelected={selectedTab === 'today'} />
                    <TabButton type="week" title="Semana" isSelected={selectedTab === 'week'} />
                    <TabButton type="month" title="Mes" isSelected={selectedTab === 'month'} />
                </View>

                {/* Main Stats Cards */}
                <View style={styles.mainStatsContainer}>
                    <View style={styles.mainStatCard}>
                        <Text style={styles.mainStatNumber}>{currentData.pomodoros}</Text>
                        <Text style={styles.mainStatLabel}>
                            POMODOROS {selectedTab === 'today' ? 'HOY' : selectedTab === 'week' ? 'ESTA SEMANA' : 'ESTE MES'}
                        </Text>
                    </View>

                    <View style={styles.mainStatCard}>
                        <Text style={styles.mainStatNumber}>{currentData.totalTime}</Text>
                        <Text style={styles.mainStatLabel}>TIEMPO TOTAL</Text>
                    </View>
                </View>

                {/* Progress Chart */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>
                        {selectedTab === 'today' ? 'Progreso Semanal' :
                            selectedTab === 'week' ? 'Progreso Semanal' :
                                'Progreso Mensual'}
                    </Text>

                    <View style={styles.chartContainer}>
                        <View style={styles.chart}>
                            {currentData.weeklyChart.map((stat, index) => (
                                <View key={index} style={styles.chartDay}>
                                    <View style={styles.chartBarContainer}>
                                        <View
                                            style={[
                                                styles.chartBar,
                                                {
                                                    height: maxPomodoros > 0 ? `${(stat.pomodoros / maxPomodoros) * 100}%` : '0%',
                                                    backgroundColor: stat.active ? colors.primary :
                                                        stat.pomodoros > 0 ? colors.primaryContainer : colors.surfaceVariant,
                                                }
                                            ]}
                                        />
                                    </View>
                                    <Text style={[styles.chartValue, stat.active && styles.chartValueActive]}>
                                        {stat.pomodoros}
                                    </Text>
                                    <Text style={[styles.chartLabel, stat.active && styles.chartLabelActive]}>
                                        {stat.day}
                                    </Text>
                                </View>
                            ))}
                        </View>
                    </View>
                </View>

                {/* Additional Stats */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Resumen</Text>

                    <View style={styles.summaryGrid}>
                        <View style={styles.summaryCard}>
                            <Icon name="assignment-turned-in" size={32} color={colors.primary} />
                            <Text style={styles.summaryNumber}>{currentData.completedTasks}</Text>
                            <Text style={styles.summaryLabel}>Tareas completadas</Text>
                        </View>

                        <View style={styles.summaryCard}>
                            <Icon name="trending-up" size={32} color={colors.primary} />
                            <Text style={styles.summaryNumber}>
                                {selectedTab === 'today' ? '8.5/10' :
                                    selectedTab === 'week' ? '7.2/10' : '8.1/10'}
                            </Text>
                            <Text style={styles.summaryLabel}>Productividad</Text>
                        </View>
                    </View>
                </View>

                {/* Achievements */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Logros</Text>

                    {currentData.achievements.map((achievement, index) => (
                        <View key={index} style={styles.achievementCard}>
                            <Icon name="emoji-events" size={40} color={colors.warning} />
                            <View style={styles.achievementContent}>
                                <Text style={styles.achievementTitle}>{achievement.title}</Text>
                                <Text style={styles.achievementDescription}>
                                    {achievement.description}
                                </Text>
                            </View>
                        </View>
                    ))}
                </View>

                {/* Action Button */}
                <TouchableOpacity
                    style={styles.actionButton}
                    onPress={handleBack}
                    activeOpacity={0.8}
                >
                    <Icon name="home" size={24} color={colors.onPrimary} />
                    <Text style={styles.actionButtonText}>Volver al inicio</Text>
                </TouchableOpacity>
            </ScrollView>

            {/* Bottom Navigation */}
            <View style={styles.bottomNavigation}>
                <TouchableOpacity style={styles.navItem} onPress={() => navigation.navigate('Home')}>
                    <Icon name="home" size={35} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Pomodoro')}
                >
                    <Icon name="timer" size={35} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Tasks')}
                >
                    <Icon name="assignment" size={35} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="bar-chart" size={35} color={colors.onBackground} />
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
        paddingTop: 20,
        paddingBottom: 100,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
        paddingTop: 60,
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
    headerTitle1: {
        fontSize: 24,
        fontWeight: '600',
        color: colors.onBackground,
        fontFamily: 'Roboto',
    },

    headerTitle: {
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

    // Main Stats Cards
    mainStatsContainer: {
        flexDirection: 'row',
        gap: 16,
        marginBottom: 24,
    },
    mainStatCard: {
        flex: 1,
        backgroundColor: colors.primaryContainer,
        borderRadius: borderRadius.lg,
        padding: 24,
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    mainStatNumber: {
        fontSize: 45,
        fontWeight: '500',
        color: colors.onPrimaryContainer,
        fontFamily: 'Roboto',
        lineHeight: 52,
        marginBottom: 8,
    },
    mainStatLabel: {
        fontSize: 16,
        fontWeight: '400',
        color: colors.onPrimaryContainer,
        fontFamily: 'Roboto',
        textAlign: 'center',
        letterSpacing: 0.5,
    },

    // Tabs
    tabsContainer: {
        flexDirection: 'row',
        backgroundColor: colors.surfaceVariant,
        borderRadius: 28,
        padding: 2,
        marginBottom: 32,
        gap: 2,
    },
    tabButton: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 26,
        gap: 8,
    },
    tabButtonSelected: {
        backgroundColor: colors.primary,
    },
    tabText: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.onSurfaceVariant,
        fontFamily: 'Roboto',
    },
    tabTextSelected: {
        color: colors.onPrimary,
    },

    // Chart
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        fontSize: 20,
        fontWeight: '600',
        color: colors.onBackground,
        fontFamily: 'Roboto',
        marginBottom: 16,
    },
    chartContainer: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        padding: 20,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    chart: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        height: 120,
    },
    chartDay: {
        flex: 1,
        alignItems: 'center',
    },
    chartBarContainer: {
        height: 80,
        justifyContent: 'flex-end',
        marginBottom: 8,
    },
    chartBar: {
        width: 20,
        borderRadius: 10,
        minHeight: 4,
    },
    chartValue: {
        fontSize: 12,
        fontWeight: '500',
        color: colors.onSurface,
        fontFamily: 'Roboto',
        marginBottom: 4,
    },
    chartValueActive: {
        color: colors.primary,
        fontWeight: '600',
    },
    chartLabel: {
        fontSize: 10,
        color: colors.onSurfaceVariant,
        fontFamily: 'Roboto',
    },
    chartLabelActive: {
        color: colors.primary,
        fontWeight: '600',
    },

    // Summary Grid
    summaryGrid: {
        flexDirection: 'row',
        gap: 16,
    },
    summaryCard: {
        flex: 1,
        backgroundColor: colors.surface,
        padding: 20,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    summaryNumber: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.onSurface,
        fontFamily: 'Roboto',
        marginTop: 8,
        marginBottom: 4,
    },
    summaryLabel: {
        fontSize: 12,
        color: colors.onSurfaceVariant,
        fontFamily: 'Roboto',
        textAlign: 'center',
    },

    // Achievement
    achievementCard: {
        backgroundColor: colors.surface,
        borderRadius: borderRadius.md,
        padding: 20,
        flexDirection: 'row',
        alignItems: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
    },
    achievementContent: {
        flex: 1,
        marginLeft: 16,
    },
    achievementTitle: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.onSurface,
        fontFamily: 'Roboto',
        marginBottom: 4,
    },
    achievementDescription: {
        fontSize: 14,
        color: colors.onSurfaceVariant,
        fontFamily: 'Roboto',
        lineHeight: 20,
    },

    // Action Button
    actionButton: {
        backgroundColor: colors.primary,
        borderRadius: borderRadius.md,
        paddingVertical: 16,
        paddingHorizontal: 24,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        gap: 8,
        marginTop: 16,
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    actionButtonText: {
        color: colors.onPrimary,
        fontSize: 16,
        fontWeight: '600',
        fontFamily: 'Roboto',
    },

    // Bottom Navigation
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

export default StatisticsScreen;