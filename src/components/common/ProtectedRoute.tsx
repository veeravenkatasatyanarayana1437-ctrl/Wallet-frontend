import { Navigate } from "react-router-dom";
import useAppStore from "../../store/useAppStore";

interface Props {
  children: React.ReactNode;
  requireTpin?: boolean;
}

function ProtectedRoute({ children, requireTpin = false }: Props) {
  const { token, tpinVerifiedInSession } = useAppStore();

  if (!token) return <Navigate to="/login" replace />;
  if (requireTpin && !tpinVerifiedInSession) return <Navigate to="/verify-tpin" replace />;

  return <>{children}</>;
}

export default ProtectedRoute;
