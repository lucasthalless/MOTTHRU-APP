// src/services/authService.ts
import {
    auth,
    signInWithEmailAndPassword as fbSignIn,
    createUserWithEmailAndPassword as fbCreateUser,
    firebaseSignOut as fbSignOut,
    sendPasswordResetEmail as fbSendReset,
    onAuthStateChanged as fbOnAuthStateChanged,
    FirebaseUser as FBUser,
} from '../fetcher/firebaseFetcher';
import { Usuario } from '../model/usuario';

function mapFirebaseUser(u: FBUser | null): Usuario | null {
    if (!u) return null;
    return {
        email: u.email ?? '',
        senha: '',
    };
}

function mapAuthError(code: string) {
    if (code.includes('auth/user-not-found')) return 'Usuário não encontrado';
    if (code.includes('auth/wrong-password')) return 'Senha incorreta';
    if (code.includes('auth/invalid-email')) return 'Email inválido';
    if (code.includes('auth/email-already-in-use')) return 'Email já está em uso';
    if (code.includes('auth/weak-password')) return 'Senha muito fraca';
    return 'Erro de autenticação';
}

export const authService = {
    signIn: async (email: string, senha: string): Promise<{ user: Usuario | null; error?: string }> => {
        try {
            const cred = await fbSignIn(auth, email, senha);
            return { user: mapFirebaseUser(cred.user) };
        } catch (err: any) {
            return { user: null, error: mapAuthError(err.code ?? err.message ?? '') };
        }
    },

    signUp: async (email: string, senha: string): Promise<{ user: Usuario | null; error?: string }> => {
        try {
            const cred = await fbCreateUser(auth, email, senha);
            return { user: mapFirebaseUser(cred.user) };
        } catch (err: any) {
            return { user: null, error: mapAuthError(err.code ?? err.message ?? '') };
        }
    },

    signOut: async (): Promise<{ success: boolean; error?: string }> => {
        try {
            await fbSignOut(auth);
            return { success: true };
        } catch (err: any) {
            return { success: false, error: err.message ?? 'Erro ao deslogar' };
        }
    },

    resetPassword: async (email: string): Promise<{ success: boolean; error?: string }> => {
        try {
            await fbSendReset(auth, email);
            return { success: true };
        } catch (err: any) {
            return { success: false, error: mapAuthError(err.code ?? err.message ?? '') };
        }
    },

    onAuthState: (callback: (user: Usuario | null) => void) => {
        return fbOnAuthStateChanged(auth, (u) => callback(mapFirebaseUser(u)));
    },
};
