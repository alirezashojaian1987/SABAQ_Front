import styles from "./My_course.module.scss";
import { IoPersonOutline } from "react-icons/io5";

type MyCoursesCardProps={
    id:number;
    img_src:string;
    title:string;
    teacher:string;
    progress:number;
};

export default function My_course_card({
    id,
    img_src,
    title,
    teacher,
    progress,
}:MyCoursesCardProps){
    return(
        <div
            className={styles.course_card_info}
            onClick={()=>console.log(id)}
        >
            <div className={styles.course_img}>
                <img src={img_src} alt={title}/>
            </div>

            <div className={styles.content}>
                <h4>{title}</h4>

                <div className={styles.teacher}>
                    <IoPersonOutline/>
                    <span>{teacher}</span>
                </div>

                <div className={styles.progress_section}>
                    <div className={styles.progress_header}>
                        <span>مشاهده</span>
                        <span className={styles.progress_percent}>{progress}%</span>
                    </div>

                    <div className={styles.progress_bar}>
                        <div
                            className={styles.progress_fill}
                            style={{width:`${progress}%`}}
                        />
                    </div>
                </div>
            </div>

            <div className={styles.line}></div>

            <div className={styles.card_footer}>
                <button>ادامه یادگیری</button>
            </div>
        </div>
    );
}