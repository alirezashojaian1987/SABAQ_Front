import styles from "./Course_sidebar.module.scss";
import { useState } from "react";
import { IoChevronDown } from "react-icons/io5";
import { IoPlayCircleOutline } from "react-icons/io5";

export default function Course_sidebar(){
    const chapters=[
        {
            id:1,
            title:"فصل اول: مقدمه",
            locked:false,
            videos:[
                {
                    id:1,
                    title:"معرفی دوره",
                    duration:"09:11",
                },

                {
                    id:2,
                    title:"نصب ابزار ها",
                    duration:"16:39"
                }
            ]
        },

        {
            id:2,
            title:"فصل دوم: مبانی",
            locked:true,
            videos:[
                {
                    id:1,
                    title:"مبانی React",
                    duration:"12:20"
                },

                {
                    id:2,
                    title:"JSX",
                    duration:"18:40"
                }
            ]
        }
    ];

    const [openChapter,setOpenChapter]=useState<number | null>(1);

    const handleToggle=(id:number)=>{
        setOpenChapter(openChapter===id ? null : id);
    }

    return(
        <aside className={styles.sidebar}>
            <h2>سرفصل های دوره</h2>
            {chapters.map(chapter=>(
                <div
                    key={chapter.id}
                    className={styles.chapter}
                >
                    <button
                        className={`${styles.chapter_btn} ${openChapter===chapter.id ? styles.chapter_active : ""}`}
                        onClick={()=>handleToggle(chapter.id)}
                    >
                        <span>{chapter.title}</span>
                        <IoChevronDown
                            className={openChapter===chapter.id ? styles.rotate : ""}
                        />
                    </button>

                    <div
                        className={`
                            ${styles.lessons_wrapper}
                            ${
                                openChapter===chapter.id
                                    ? styles.open
                                    : styles.closed
                            }
                        `}
                    >
                        <div className={styles.lessons}>
                            {chapter.videos.map(video=>(
                                <button
                                    key={video.id}
                                    className={styles.lesson}
                                >
                                    <div className={styles.lesson_number}>{video.id}</div>
                                    <div className={styles.lesson_title}>{video.title}</div>
                                    <div className={styles.lesson_meta}>
                                        <span>{video.duration}</span>
                                        <IoPlayCircleOutline/>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            ))}
        </aside>
    )
}