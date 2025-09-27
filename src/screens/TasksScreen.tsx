// src/screens/main/TasksScreen.tsx
import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TouchableOpacity,
    StatusBar,
    SafeAreaView,
    TextInput,
    Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';
import { colors, spacing, borderRadius } from '../theme/colors';

interface TasksScreenProps {
    navigation: any;
}

interface Task {
    id: string;
    title: string;
    subtitle?: string;
    completed: boolean;
    isActive: boolean;
    category: 'Estudio' | 'Trabajo' | 'Personal';
    pomodoros?: number;
    totalPomodoros?: number;
}

export const TasksScreen: React.FC<TasksScreenProps> = ({ navigation }) => {
    const [newTaskText, setNewTaskText] = useState('');

    // Datos iniciales mockeados
    const [tasks, setTasks] = useState<Task[]>([
        {
            id: '1',
            title: 'Completar Informe Mensual',
            subtitle: '2 de 4 pomodoros completado',
            completed: false,
            isActive: true,
            category: 'Trabajo',
            pomodoros: 2,
            totalPomodoros: 4,
        },
        {
            id: '2',
            title: 'Completar wireframes',
            completed: true,
            isActive: false,
            category: 'Estudio',
        },
        {
            id: '3',
            title: 'MVP UX',
            completed: true,
            isActive: false,
            category: 'Trabajo',
        },
    ]);

    const handleBack = () => {
        navigation.navigate('Home');
    };

    const addNewTask = () => {
        if (newTaskText.trim() === '') {
            Alert.alert('Error', 'Por favor escribe una tarea');
            return;
        }

        const newTask: Task = {
            id: Date.now().toString(),
            title: newTaskText.trim(),
            completed: false,
            isActive: false,
            category: 'Personal',
        };

        setTasks([...tasks, newTask]);
        setNewTaskText('');
    };

    const toggleTaskCompletion = (taskId: string) => {
        setTasks(tasks.map(task =>
            task.id === taskId
                ? { ...task, completed: !task.completed, isActive: task.completed ? false : task.isActive }
                : task
        ));
    };

    const setActiveTask = (taskId: string) => {
        setTasks(tasks.map(task => ({
            ...task,
            isActive: task.id === taskId && !task.completed
        })));
    };

    const deleteTask = (taskId: string) => {
        Alert.alert(
            'Eliminar tarea',
            '¿Estás seguro que deseas eliminar esta tarea?',
            [
                { text: 'Cancelar', style: 'cancel' },
                {
                    text: 'Eliminar',
                    style: 'destructive',
                    onPress: () => setTasks(tasks.filter(task => task.id !== taskId))
                }
            ]
        );
    };

    const getCategoryColor = (category: string) => {
        switch (category) {
            case 'Estudio': return colors.primary;
            case 'Trabajo': return '#6B5CE7';
            case 'Personal': return colors.warning;
            default: return colors.onSurfaceVariant;
        }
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
                        style={styles.backButton}
                        onPress={handleBack}
                        activeOpacity={0.7}
                    >
                        <Icon name="arrow-back" size={24} color={colors.onBackground} />
                    </TouchableOpacity>

                    <View style={styles.headerContent}>
                        <Text style={styles.headerTitle}>Mis Tareas</Text>
                    </View>

                    <TouchableOpacity
                        style={styles.menuButton}
                        activeOpacity={0.7}
                    >
                        <Icon name="more-vert" size={24} color={colors.onBackground} />
                    </TouchableOpacity>
                </View>

                {/* Tasks List */}
                <View style={styles.tasksList}>
                    {tasks.map((task) => (
                        <View key={task.id} style={styles.taskContainer}>
                            {task.isActive ? (
                                // Active Task Card
                                <View style={styles.activeTaskCard}>
                                    <View style={styles.activeTaskHeader}>
                                        <View style={styles.activeTaskBadge}>
                                            <Icon name="playlist-add-check" size={16} color={colors.onPrimary} />
                                            <Text style={styles.activeTaskBadgeText}>
                                                List Item/List Item: -2 Density
                                            </Text>
                                        </View>
                                    </View>

                                    <View style={styles.activeTaskContent}>
                                        <Text style={styles.activeTaskTitle}>A</Text>
                                        <View style={styles.activeTaskInfo}>
                                            <Text style={styles.activeTaskMainText}>{task.title}</Text>
                                            {task.subtitle && (
                                                <Text style={styles.activeTaskSubText}>{task.subtitle}</Text>
                                            )}
                                        </View>
                                    </View>
                                </View>
                            ) : (
                                // Regular Task Item
                                <TouchableOpacity
                                    style={styles.taskItem}
                                    onPress={() => !task.completed && setActiveTask(task.id)}
                                    onLongPress={() => deleteTask(task.id)}
                                    activeOpacity={0.7}
                                >
                                    <View style={styles.taskIcon}>
                                        <Icon
                                            name="assignment"
                                            size={24}
                                            color={colors.onSurfaceVariant}
                                        />
                                    </View>

                                    <View style={styles.taskContent}>
                                        <Text style={[
                                            styles.taskTitle,
                                            task.completed && styles.taskTitleCompleted
                                        ]}>
                                            {task.title}
                                        </Text>
                                    </View>

                                    <View style={styles.taskActions}>
                                        <Text style={[
                                            styles.categoryText,
                                            { color: getCategoryColor(task.category) }
                                        ]}>
                                            {task.category}
                                        </Text>

                                        <TouchableOpacity
                                            style={styles.checkbox}
                                            onPress={() => toggleTaskCompletion(task.id)}
                                            activeOpacity={0.7}
                                        >
                                            <Icon
                                                name={task.completed ? "check-box" : "check-box-outline-blank"}
                                                size={24}
                                                color={task.completed ? colors.primary : colors.onSurfaceVariant}
                                            />
                                        </TouchableOpacity>
                                    </View>
                                </TouchableOpacity>
                            )}
                        </View>
                    ))}
                </View>

                {/* Add New Task */}
                <View style={styles.addTaskContainer}>
                    <Text style={styles.addTaskLabel}>Tarea</Text>
                    <View style={styles.addTaskInputContainer}>
                        <TextInput
                            style={styles.addTaskInput}
                            placeholder="Agregue una nueva tarea"
                            value={newTaskText}
                            onChangeText={setNewTaskText}
                            onSubmitEditing={addNewTask}
                            returnKeyType="done"
                        />
                        <TouchableOpacity
                            style={styles.addButton}
                            onPress={addNewTask}
                            activeOpacity={0.7}
                        >
                            <Icon name="add" size={24} color={colors.primary} />
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>

            {/* Bottom Navigation */}
            <View style={styles.bottomNavigation}>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Home')}
                >
                    <Icon name="home" size={35} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
                <TouchableOpacity
                    style={styles.navItem}
                    onPress={() => navigation.navigate('Pomodoro')}
                >
                    <Icon name="timer" size={35} color={colors.onSurfaceVariant} />
                </TouchableOpacity>
                <TouchableOpacity style={styles.navItem}>
                    <Icon name="assignment" size={35} color={colors.onBackground} />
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
    scrollContent: {
        flexGrow: 1,
        paddingHorizontal: 24,
        paddingTop: 60,
        paddingBottom: 100,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 32,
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
    menuButton: {
        padding: 8,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
    },
    headerTitle: {
        fontSize: 28,
        fontWeight: '700',
        color: '#6B5CE7',
        fontFamily: 'Inter',
        lineHeight: 20,
        letterSpacing: 0.32,
        textShadowColor: 'rgba(102, 126, 234, 0.3)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },

    // Tasks List
    tasksList: {
        marginBottom: 32,
    },
    taskContainer: {
        marginBottom: 16,
    },

    // Active Task
    activeTaskCard: {
        backgroundColor: colors.primaryContainer,
        borderRadius: borderRadius.lg,
        borderWidth: 2,
        borderColor: colors.primary,
        padding: 16,
        elevation: 3,
        shadowColor: colors.primary,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    activeTaskHeader: {
        marginBottom: 12,
    },
    activeTaskBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.primary,
        paddingHorizontal: 8,
        paddingVertical: 4,
        borderRadius: 12,
        alignSelf: 'flex-start',
        gap: 4,
    },
    activeTaskBadgeText: {
        fontSize: 10,
        color: colors.onPrimary,
        fontWeight: '500',
    },
    activeTaskContent: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
    },
    activeTaskTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        color: colors.onPrimaryContainer,
        backgroundColor: colors.primary,
        width: 32,
        height: 32,
        textAlign: 'center',
        textAlignVertical: 'center',
        borderRadius: 16,
        color: colors.onPrimary,
    },
    activeTaskInfo: {
        flex: 1,
    },
    activeTaskMainText: {
        fontSize: 16,
        fontWeight: '600',
        color: colors.onPrimaryContainer,
        marginBottom: 4,
    },
    activeTaskSubText: {
        fontSize: 14,
        color: colors.onPrimaryContainer,
        opacity: 0.8,
    },

    // Regular Tasks
    taskItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        padding: 16,
        borderRadius: borderRadius.md,
        elevation: 1,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
    },
    taskIcon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.surfaceVariant,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    taskContent: {
        flex: 1,
    },
    taskTitle: {
        fontSize: 16,
        fontWeight: '500',
        color: colors.onSurface,
    },
    taskTitleCompleted: {
        textDecorationLine: 'line-through',
        color: colors.onSurfaceVariant,
    },
    taskActions: {
        alignItems: 'flex-end',
        gap: 8,
    },
    categoryText: {
        fontSize: 12,
        fontWeight: '500',
    },
    checkbox: {
        padding: 4,
    },

    // Add Task
    addTaskContainer: {
        marginTop: 16,
    },
    addTaskLabel: {
        fontSize: 14,
        fontWeight: '500',
        color: colors.primary,
        marginBottom: 8,
    },
    addTaskInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.surface,
        borderRadius: borderRadius.lg,
        borderWidth: 2,
        borderColor: colors.primary,
        paddingHorizontal: 16,
        paddingVertical: 4,
    },
    addTaskInput: {
        flex: 1,
        fontSize: 16,
        color: colors.onSurface,
        paddingVertical: 12,
    },
    addButton: {
        padding: 8,
        borderRadius: 12,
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

export default TasksScreen;