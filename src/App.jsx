import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import authService from "./appwrite/auth";
import useAuth from "./context/useAuth";
import ProtectedRoute from "./components/ProtectedRoute";
import PublicRoute from "./components/PublicRoute";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import AnalysisDetails from "./pages/AnalysisDetails";

function App() {
    const {
    setUser,
    setIsAuthenticated,
    setLoading,
} = useAuth();

useEffect(() => {

    const checkAuth = async () => {

        try {

            const currentUser = await authService.getCurrentUser();

            if (currentUser) {

                setUser(currentUser);
                setIsAuthenticated(true);

            } else {

                setUser(null);
                setIsAuthenticated(false);

            }

        } catch (error) {

            console.error(error);

            setUser(null);
            setIsAuthenticated(false);

        } finally {

            setLoading(false);

        }

    };

    checkAuth();

}, [setUser, setIsAuthenticated, setLoading]);

    return (
        <BrowserRouter>


            <Routes>
                <Route
                    path="/"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/login"
                    element={
                        <PublicRoute>
                            <Login />
                        </PublicRoute>
                    }
                />

                <Route
                    path="/signup"
                    element={
                        <PublicRoute>
                            <Signup />
                        </PublicRoute>
                    }
                />
                <Route
                    path="/history"
                    element={
                        <ProtectedRoute>
                            <History />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/history/:id"
                    element={
                        <ProtectedRoute>
                            <AnalysisDetails />
                        </ProtectedRoute>
                    }
                />
            </Routes>
        </BrowserRouter>
    );
}

export default App;