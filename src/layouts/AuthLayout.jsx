import { Outlet } from "react-router-dom";

const AuthLayout = () => {
  return (
    <div className="auth-bg">
      <Outlet />
    </div>
  );
};

export default AuthLayout;
