import styles from "./Dashboard.module.scss";
import type { ReactNode } from "react";

import {
    IoBookOutline,
    IoPeopleOutline,
    IoPersonOutline,
    IoShieldCheckmarkOutline,
    IoSchoolOutline,
} from "react-icons/io5";

//Mock datas
type StatCard={
    label:string;
    value:string | number;
    icon:ReactNode;
    iconClassName:string;
};

type LoginRow={
    name:string;
    role:"Teacher" | "Parent" | "Admin";
    date:string;
    roleClassName:string;
};

type CourseRow={
    course:string;
    teacher:string;
    added:string;
};

export default function Admin_dashboard(){
    const stats:StatCard[]=[
        {
            label:"دوره‌ها",
            value:128,
            icon:<IoBookOutline className={styles.stat_icon} />,
            iconClassName:styles.stat_blue,
        },
        {
            label:"اساتید",
            value:24,
            icon:<IoSchoolOutline className={styles.stat_icon} />,
            iconClassName:styles.stat_emerald,
        },
        {
            label:"کودکان",
            value:356,
            icon:<IoPeopleOutline className={styles.stat_icon} />,
            iconClassName:styles.stat_amber,
        },
        {
            label:"والدین",
            value:182,
            icon:<IoPersonOutline className={styles.stat_icon} />,
            iconClassName:styles.stat_purple,
        },
        {
            label:"ادمین‌ها",
            value:4,
            icon:<IoShieldCheckmarkOutline className={styles.stat_icon} />,
            iconClassName:styles.stat_rose,
        },
    ];

    const logins:LoginRow[]=[
        {
            name: "Sara Ahmadi",
            role: "Teacher",
            date: "26 Jul 2026",
            roleClassName: styles.badge_blue,
        },

        {
            name: "Reza Karimi",
            role: "Parent",
            date: "26 Jul 2026",
            roleClassName: styles.badge_purple,
        },

        {
            name: "Admin User",
            role: "Admin",
            date: "25 Jul 2026",
            roleClassName: styles.badge_rose,
        },

        {
            name: "Mina Hosseini",
            role: "Teacher",
            date: "25 Jul 2026",
            roleClassName: styles.badge_emerald,
        },
    ];

    const courses:CourseRow[]=[
        {
            course: "English Basics",
            teacher: "Sara Ahmadi",
            added: "24 Jul 2026",
        },

        {
            course: "Maths Level 2",
            teacher: "Ali Rezaei",
            added: "23 Jul 2026",
        },

        {
            course: "Art & Craft",
            teacher: "Mina Hosseini",
            added: "22 Jul 2026",
        },

        {
            course: "Science Fun",
            teacher: "Reza Karimi",
            added: "20 Jul 2026",
        },
    ];

    return(
        <div className={styles.admin_dashboard}>
            <header className={styles.page_header}>
                <h1>پنل مدیریت</h1>
                <p>نمای کلی از فعالیت های سایت، کاربران و دوره ها</p>
            </header>

            <section className={styles.stats_grid}>
                {stats.map((stat)=>(
                    <article key={stat.label} className={styles.stat_card}>
                        <div className={styles.stat_top}>
                            <div className={`${styles.stat_icon_box} ${stat.iconClassName}`}>
                                {stat.icon}
                            </div>
                            <span className={styles.stat_label}>{stat.label}</span>
                        </div>
                        <p className={styles.stat_value}>{stat.value}</p>
                    </article>
                ))}
            </section>

            <section className={styles.panels_grid}>
                <article className={styles.panel_card}>
                    <h3>آخرین ورود کاربران</h3>

                    <div className={styles.table_wrap}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>نام</th>
                                    <th>نقش</th>
                                    <th>تاریخ</th>
                                </tr>
                            </thead>

                            <tbody>
                                {logins.map((row) => (
                                    <tr key={`${row.name}-${row.date}`}>
                                        <td>{row.name}</td>
                                        <td>
                                            <span className={`${styles.badge} ${row.roleClassName}`}>
                                                {row.role}
                                            </span>
                                        </td>
                                        <td className={styles.muted_cell}>{row.date}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </article>

                <article className={styles.panel_card}>
                    <h3>آخرین دوره‌های اضافه شده</h3>

                    <div className={styles.table_wrap}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>دوره</th>
                                    <th>استاد</th>
                                    <th>تاریخ</th>
                                </tr>
                            </thead>

                            <tbody>
                                {courses.map((row) => (
                                    <tr key={`${row.course}-${row.added}`}>
                                        <td>{row.course}</td>
                                        <td>{row.teacher}</td>
                                        <td className={styles.muted_cell}>{row.added}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </article>
            </section>
        </div>
    )
}