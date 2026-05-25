import { Navigate } from "react-router-dom";
import useAppStore from "../../store/useAppStore";

interface Props { children: React.ReactNode; }

export default function PublicRoute({ children }: Props) {
  const token = useAppStore((s) => s.token);
  if (token) return <Navigate to="/dashboard" replace />;
  return <>{children}</>;
}
