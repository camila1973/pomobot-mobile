import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import {LoginScreen} from '../screens/auth/LoginScreen';
import {RegisterScreen} from '../screens/auth/RegisterScreen';
import {HomeScreen} from '../screens/HomeScreen.tsx';
import {PomodoroScreen} from '../screens/PomodoroScreen';
import {StatisticsScreen} from '../screens/StatisticsScreen';
import {TasksScreen} from '../screens/TasksScreen';
import { colors } from '../theme/colors';

const Stack = createStackNavigator();

export function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator
                initialRouteName="Login"
                screenOptions={{
                    headerShown: false,
                    cardStyle: { backgroundColor: colors.background },
                }}
            >
                <Stack.Screen name="Login" component={LoginScreen} />
                <Stack.Screen name="Register" component={RegisterScreen} />
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="Pomodoro" component={PomodoroScreen} />
                <Stack.Screen name="Statistics" component={StatisticsScreen} />
                <Stack.Screen name="Tasks" component={TasksScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default AppNavigator;