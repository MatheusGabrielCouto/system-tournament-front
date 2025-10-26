import React from "react";

export interface AuthContextProps {
  handleSignInUser: (data: {
    email: string;
    password: string;
    setLoading: (loading: boolean) => void;
    nextRequest?: () => Promise<void>
  }) => void;
  handleSignOut: () => void
}

const AuthContext = React.createContext<AuthContextProps>({} as AuthContextProps);

export default AuthContext;