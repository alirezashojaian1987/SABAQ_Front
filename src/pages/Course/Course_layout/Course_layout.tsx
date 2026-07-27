import Course_sidebar from "../components/Course_sidebar/Course_sidebar";
import styles from "./Course_layout.module.scss";
import { Outlet } from "react-router-dom";

export default function DashboardLayout(){
    return(
        <div className={styles.course_layout}>
            <Course_sidebar/>
            <main className={styles.course_content}>
                <Outlet/>
            </main>
        </div>
    )
}