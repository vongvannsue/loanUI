import React, {useEffect, useState} from "react";
import {Layout, theme, Typography} from "antd";
import {useNavigate} from "react-router-dom";
import "react-toastify/dist/ReactToastify.css";
import SidebarLayout from "@/ui_components/Sidebar.jsx";
import HomePage from "@/pages/HomePage.jsx";
import Footer from "./Footer";

const AppLayout = ({isAuthenticated, username, setIsAuthenticated, setUsername}) => {
    const [darkMode, setDarkMode] = useState(localStorage.getItem("dark") === "true");
    const navigate = useNavigate();
    const {Title} = Typography;

    useEffect(() => {
        if (localStorage.getItem("dark") === null) {
            localStorage.setItem("dark", "false");
        }
    }, []);

    const handleDarkMode = () => {
        const newDarkMode = !darkMode;
        setDarkMode(newDarkMode);
        localStorage.setItem("dark", newDarkMode ? "true" : "false");
    };

    const {
        token: {colorBgContainer, borderRadiusLG},
    } = theme.useToken();

    return (
        <div className={darkMode ? "dark" : ""}>
            <main className="w-full bg-[#ffffff] dark:bg-[#181A2A]">
                <div className="flex h-screen">
                    <SidebarLayout
                        darkMode={darkMode}
                        handleDarkMode={handleDarkMode}
                        isAuthenticated={isAuthenticated}
                        username={username}
                        setIsAuthenticated={setIsAuthenticated}
                        setUsername={setUsername}
                    >
                        <HomePage/>
                        {/*<Chart/>*/}
                        <Footer/>
                    </SidebarLayout>
                </div>
            </main>
        </div>
    );
};

export default AppLayout;
