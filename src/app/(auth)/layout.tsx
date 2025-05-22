import React from "react";

type Props = {
    children: React.ReactNode;
}

const AuthLayout = ({ children }: Props) => {
    return (
        <div className="w-full h-full">
            {children}
      </div>
  )
};

export default AuthLayout;
