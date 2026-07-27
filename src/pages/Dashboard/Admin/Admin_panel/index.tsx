import styles from "./Admin_panel.module.scss";
import { FaExternalLinkAlt } from "react-icons/fa";

export default function Admin_panel(){
    return(
        <div className={styles.admin_panel}>
            <header className={styles.page_header}>
                <h1>پنل ادمین</h1>
                <p>هدایت به بخش پنل اصلی</p>
            </header>

            <section className={styles.panel_box}>
                <div className={styles.panel_content}>
                    <h2>ورود به پنل اصلی</h2>
                    <p>از این بخش میتوانید به پنل مدیریت Django خود وارد شده و تنظیمات اصلی سایت را انجام دهید</p>
                </div>

                <a href="" target="_blank" className={styles.panel_link}>
                    <span>هدایت به پنل Django</span>
                    <FaExternalLinkAlt/>
                </a>
            </section>
        </div>
    )
}