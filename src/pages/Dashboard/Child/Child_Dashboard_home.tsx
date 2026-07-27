import My_course_card from "../Components/My_course_card/My_course_card";
import styles from "./Child_dashboard.module.scss";

import { IoLibraryOutline } from "react-icons/io5";

export default function Child_Dashboard_home(){
    const courses=[
        {
            id:1,
            img_src:"",
            title:"ریاضی",
            teacher:"مینا احمدی",
            progress:80,
        },

        {
            id:2,
            img_src:"",
            title:"علوم",
            teacher:"حسن احمدی",
            progress:50,
        },

        {
            id:3,
            img_src:"",
            title:"فارسی",
            teacher:"سینا محمدی",
            progress:60,
        },
    ]

    return(
        <section className={styles.child_dashboard}>
            <header className={styles.page_header}>
                <div className={styles.left}>
                    <IoLibraryOutline/>
                    <div>
                        <h1>داشبورد من</h1>
                        <p>{courses.length} درس فعال</p>
                    </div>
                </div>
            </header>
            <div className={styles.MyCourses_container}>
                <div className={styles.header}>
                    <h2>درس های من</h2>
                </div>

                <div className={styles.courses_grid}>
                    {courses.map(course=>(
                        <My_course_card
                            key={course.id}
                            {...course}
                        />
                    ))}
                </div>
            </div>
        </section>
    )
}