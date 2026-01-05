import { PropsWithChildren } from "react";
import Sidebar from "./Sidebar";
import MobileNav from "./MobileNav";

const Layout = ({ children }: PropsWithChildren) => {
    return (
        <div className="flex min-h-screen w-full bg-background">
            <Sidebar />
            <main className="flex-1 flex flex-col min-h-screen relative overflow-hidden pb-16 xl:pb-0">
                <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-6 lg:p-8">
                    <div className="mx-auto max-w-7xl animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {children}
                    </div>
                </div>
                <MobileNav />
            </main>
        </div>
    );
};

export default Layout;
