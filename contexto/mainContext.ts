import { createContext } from "react";

type MainContextBody = {
    token: string | null,
    setToken: (valorToken: string | null) => void,
    email: string | null,
    setEmail: (valorEmail: string | null) => void,
    fecharSessao: () => void
}

const emptyMainContextBody:
    MainContextBody = {
    token: null,
    email: null,
    setToken: (valorToken: string | null) => { },
    setEmail: (valorEmail: string | null) => { },
    fecharSessao: () => { }
}


const MainContext = createContext(
    emptyMainContextBody
);

export {
    MainContextBody, emptyMainContextBody,
    MainContext
}