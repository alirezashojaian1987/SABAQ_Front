import Course_card from "../../components/Course_card/Course_card";
import Courses_options from "./components/Courses_options";
import { mock_courses } from "./types/mock_courses";

import { useState, useMemo } from "react";

import styles from "./Courses.module.scss";

import{ IoPeopleOutline,IoBookOutline,IoTimeOutline } from "react-icons/io5";

export default function Courses(){
    //mock datas for courses, will be removed later
    // const mock_courses_list=mock_courses;

    const [search,set_search]=useState("");
    const [selected_categories,set_sel_categories]=useState<string[]>([]);
    const [sort,set_sort]=useState<"default" | "popular" | "newest">("default");

    const filtered_courses=useMemo(()=>{
        let courses=[...mock_courses];

        if(search.trim()!==""){
            courses=courses.filter(course=>
                course.title.toLowerCase().includes(search.toLowerCase())
            );
        }

        if(selected_categories.length>0){
            courses = courses.filter(course=>
                selected_categories.includes(course.category)
            );
        }

        if(sort==="popular"){
            courses.sort(
                (a,b)=>b.student_count-a.student_count
            );
        }

        if(sort==="newest"){
            courses.sort(
                (a,b)=>
                    new Date(b.created_at).getTime()
                    -
                    new Date(a.created_at).getTime()
            );
        }

        return courses;
    },[
        search,
        selected_categories,
        sort
    ]);

    return(
        <div className={styles.Courses_page}>
            <section className={styles.Hero}>
                <h1>مجموعه درس‌ها</h1>

                <div className={styles.courses_stats}>
                    <div className={styles.stat_card}>
                        <IoPeopleOutline />
                        <div>
                            <h3>12,450</h3>
                            <span>دانش‌آموز</span>
                        </div>
                    </div>

                    <div className={styles.stat_card}>
                        <IoBookOutline />
                        <div>
                            <h3>250</h3>
                            <span>درس</span>
                        </div>
                    </div>

                    <div className={styles.stat_card}>
                        <IoTimeOutline />
                        <div>
                            <h3>1,870</h3>
                            <span>ساعت آموزش</span>
                        </div>
                    </div>
                </div>
                
            </section>

            <section className={styles.courses}>
                <Courses_options
                    search={search}
                    set_search={set_search}
                    selected_categories={selected_categories}
                    set_sel_categories={set_sel_categories}
                    sort={sort}
                    set_sort={set_sort}
                />

                <main className={styles.courses_container}>
                    {filtered_courses.map(course=>(
                        <Course_card
                            key={course.id}
                            {...course}
                        />
                    ))}
                </main>
            </section>
        </div>
    );
}