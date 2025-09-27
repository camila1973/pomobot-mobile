import AsyncStorage from '@react-native-async-storage/async-storage';

export interface User {
    id: string;
    name: string;
    email: string;
    createdAt: string;
}

export interface AuthResponse {
    user: User;
    token: string;
}

class MockAuthService {
    private USERS_KEY = '@pomobot_users';
    private CURRENT_USER_KEY = '@pomobot_current_user';

    // Usuarios predefinidos para testing
    private defaultUsers: User[] = [
        {
            id: '1',
            name: 'Usuario Demo',
            email: 'demo@pomobot.com',
            createdAt: new Date().toISOString(),
        },
    ];

    // Simular delay de red
    private delay(ms: number) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Inicializar datos si no existen
    async initializeData() {
        try {
            const existingUsers = await AsyncStorage.getItem(this.USERS_KEY);
            if (!existingUsers) {
                await AsyncStorage.setItem(this.USERS_KEY, JSON.stringify(this.defaultUsers));
            }
        } catch (error) {
            console.error('Error initializing data:', error);
        }
    }

    // Obtener todos los usuarios
    async getUsers(): Promise<User[]> {
        try {
            const users = await AsyncStorage.getItem(this.USERS_KEY);
            return users ? JSON.parse(users) : this.defaultUsers;
        } catch (error) {
            console.error('Error getting users:', error);
            return this.defaultUsers;
        }
    }

    // Simular login
    async login(email: string, password: string): Promise<AuthResponse> {
        await this.delay(1500); // Simular latencia de red

        const users = await this.getUsers();
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());

        if (!user) {
            throw new Error('Usuario no encontrado');
        }

        // En una app real, verificarías la contraseña hasheada
        if (password.length < 3) {
            throw new Error('Contraseña incorrecta');
        }

        const token = `mock_token_${user.id}_${Date.now()}`;

        // Guardar sesión actual
        await AsyncStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify({ user, token }));

        return { user, token };
    }

    // Simular registro
    async register(userData: { name: string; email: string; password: string }): Promise<AuthResponse> {
        await this.delay(2000); // Simular latencia de red

        const users = await this.getUsers();

        // Verificar si el email ya existe
        const existingUser = users.find(u => u.email.toLowerCase() === userData.email.toLowerCase());
        if (existingUser) {
            throw new Error('El email ya está registrado');
        }

        // Crear nuevo usuario
        const newUser: User = {
            id: Date.now().toString(),
            name: userData.name,
            email: userData.email,
            createdAt: new Date().toISOString(),
        };

        // Agregar a la lista de usuarios
        const updatedUsers = [...users, newUser];
        await AsyncStorage.setItem(this.USERS_KEY, JSON.stringify(updatedUsers));

        const token = `mock_token_${newUser.id}_${Date.now()}`;

        // Guardar sesión actual
        await AsyncStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify({ user: newUser, token }));

        return { user: newUser, token };
    }

    // Obtener usuario actual
    async getCurrentUser(): Promise<AuthResponse | null> {
        try {
            const currentUserData = await AsyncStorage.getItem(this.CURRENT_USER_KEY);
            return currentUserData ? JSON.parse(currentUserData) : null;
        } catch (error) {
            console.error('Error getting current user:', error);
            return null;
        }
    }

    // Cerrar sesión
    async logout(): Promise<void> {
        try {
            await AsyncStorage.removeItem(this.CURRENT_USER_KEY);
        } catch (error) {
            console.error('Error logging out:', error);
        }
    }

    // Verificar si hay sesión activa
    async isAuthenticated(): Promise<boolean> {
        const currentUser = await this.getCurrentUser();
        return currentUser !== null;
    }
}

// EXPORTS - CREAR INSTANCIA Y EXPORTAR DE AMBAS FORMAS
const mockAuthService = new MockAuthService();

export { mockAuthService };
export default mockAuthService;