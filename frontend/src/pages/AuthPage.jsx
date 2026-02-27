import AuthCard from "../components/auth/AuthCard";

export default function AuthPage({ onAuthenticated }) {
  return <AuthCard onAuthenticated={onAuthenticated} />;
}
