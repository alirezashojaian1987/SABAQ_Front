import Sidebar from "../Sidebar/Sidebar";
import styles from "./Dashboard.module.scss";
import { Outlet } from "react-router-dom";

export default function DashboardLayout(){
    return(
        <div className={styles.dashboard_layout}>
            <Sidebar/>
            <main className={styles.dashboard_content}>
                <Outlet/>
            </main>
        </div>
    )
}