import {AppSidebar} from "@/components/app-sidebar";
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import {Separator} from "@/components/ui/separator";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
import {useState} from "react";
import {NavLink} from "react-router-dom";
import {Switch} from "@/components/ui/switch.jsx";
import {FaHamburger} from "react-icons/fa";
import ResponsiveNavBar from "@/ui_components/ResponsiveNavBar.jsx";

// Main Layout Component
export default function SidebarLayout({
                                          darkMode,
                                          handleDarkMode,
                                          isAuthenticated,
                                          username,
                                          setIsAuthenticated,
                                          setUsername,
                                          children
                                      }) {
    const [showNavBar, setShowNavBar] = useState(false);

    function logout() {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        setIsAuthenticated(false);
        setUsername(null);
    }

    return (
        <SidebarProvider>
            <AppSidebar/>
            <SidebarInset>
                <header
                    className="flex h-16 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-12">
                    <div className="flex items-center gap-2 px-4 w-full justify-between">
                        <div className="flex items-center gap-2">
                            <SidebarTrigger className="-ml-1"/>
                            <Separator
                                orientation="vertical"
                                className="mr-2 data-[orientation=vertical]:h-4"
                            />
                            <Breadcrumb>
                                <BreadcrumbList>
                                    <BreadcrumbItem className="hidden md:block">
                                        <BreadcrumbLink href="#">
                                            Building Your Application
                                        </BreadcrumbLink>
                                    </BreadcrumbItem>
                                    <BreadcrumbSeparator className="hidden md:block"/>
                                    <BreadcrumbItem>
                                        <BreadcrumbPage>Data Fetching</BreadcrumbPage>
                                    </BreadcrumbItem>
                                </BreadcrumbList>
                            </Breadcrumb>
                        </div>

                        <nav
                            className="py-0 flex justify-end items-center gap-6 sticky top-0 z-10 dark:bg-[#141624]">
                            <ul className="flex items-center justify-end gap-10 text-[#3B3C4A] lg:flex-1 max-md:hidden dark:text-white">
                                {isAuthenticated ? (
                                    <>
                                        <li>
                                            <NavLink
                                                to={`/profile/${username}`}
                                                className={({isActive}) => (isActive ? "active" : "")}
                                            >
                                                Hi, {username}
                                            </NavLink>
                                        </li>
                                        <li onClick={logout} className="cursor-pointer">
                                            Logout
                                        </li>
                                    </>
                                ) : (
                                    <>
                                        <li>
                                            <NavLink
                                                to="/signin"
                                                className={({isActive}) => (isActive ? "active" : "")}
                                            >
                                                Login
                                            </NavLink>
                                        </li>

                                        <li>
                                            <NavLink
                                                to="/signup"
                                                className={({isActive}) => (isActive ? "active" : "")}
                                            >
                                                Register
                                            </NavLink>
                                        </li>
                                    </>
                                )}

                                <li className="font-semibold">
                                    <NavLink
                                        to="/create"
                                        className={({isActive}) => (isActive ? "active" : "")}
                                    >
                                        Create Post
                                    </NavLink>
                                </li>
                            </ul>

                            <Switch onCheckedChange={handleDarkMode} checked={darkMode}/>
                            <FaHamburger
                                className="text-2xl cursor-pointer hidden max-md:block dark:text-white"
                                onClick={() => setShowNavBar(curr => !curr)}
                            />
                        </nav>
                    </div>
                    {showNavBar && (
                        <ResponsiveNavBar
                            isAuthenticated={isAuthenticated}
                            username={username}
                            logout={logout}
                        />
                    )}
                </header>

                <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
                    {children}
                </div>
            </SidebarInset>
        </SidebarProvider>
    );
}
