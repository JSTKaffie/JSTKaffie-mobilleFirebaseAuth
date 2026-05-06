import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "../firebase";

// Define the shape of our context data
interface AuthContextType {
  user: User | null;
  isLoading: boolean;
}

// Initialize the context with a default value to avoid undefined
const AuthContext = createContext<AuthContextType>({
  user: null,
  isLoading: true,
});

interface AuthProviderProperties {
  children: ReactNode;
}

export const AuthProvider = ({ children }: AuthProviderProperties) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    console.log("initializing listener");
    // Listen for authentication state changes and update state
    //sign in state gets requested from the cloud
    //returns unsubscribe: todo: add concise explanation
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setIsLoading(false);
      console.log(
        "authentication callback, isloading:" +
          isLoading +
          "currentUser: " +
          currentUser,
      );
    });

    // Clean up the subscription on unmount
    return unsubscribe;
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for accessing the context directly
export const useAuth = () => useContext(AuthContext);
