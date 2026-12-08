export const authService = {
    async logar(email: string, senha: string) {
        if (email !== 'juliana@example.com' || senha !== 'senha123') {
            throw new Error('Login inválido');
        }
    }
};