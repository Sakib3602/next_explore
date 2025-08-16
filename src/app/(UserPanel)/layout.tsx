import Nav from '@/components/com/Nav';
import React from 'react';
interface LayoutProps {
    children: React.ReactNode;
}
const layout = ({children} : LayoutProps) => {
    return (
        <div>
            <Nav />
            {children}
        </div>
    );
};

export default layout;