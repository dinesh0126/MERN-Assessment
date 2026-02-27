import { useAuth } from "./hooks/useAuth";
import AuthPage from "./pages/AuthPage";
import DashboardPage from "./pages/DashboardPage";

export default function App() {
  const { token, user, authenticate, logout } = useAuth();

  if (!token) {
    return <AuthPage onAuthenticated={authenticate} />;
  }

  return <DashboardPage token={token} user={user} onLogout={logout} />;
}
