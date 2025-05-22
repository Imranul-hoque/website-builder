import React from "react";


type Props = {
    children: React.ReactNode;
}

const MainLayout = ({ children }:Props) => {
  return <div className="w-full h-full">{children}</div>;
};

export default MainLayout;
