interface LoginCallback {
    (sucesso: boolean, mensagem: string, token?: string): void;
}

export { LoginCallback };