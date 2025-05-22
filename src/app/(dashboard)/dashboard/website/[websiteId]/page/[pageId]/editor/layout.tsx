import React from "react";

type Props = {
    children: React.ReactNode;
}

const EditorLayout = ({children}: Props) => {
    return <div>{children}</div>;
};

export default EditorLayout;
