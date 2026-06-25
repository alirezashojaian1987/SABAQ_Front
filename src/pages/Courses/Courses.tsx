import { useParams } from "react-router-dom";
import styles from "./Courses.module.scss";

import Course_tabs from "./components/Course_tabs/Course_tabs";
import Course_vid from "./components/Course_vid/Course_vid";

export default function Courses(){
    const { c_id }=useParams();

    return(
        <div className={styles.course_page}>
                <Course_vid/>
                <Course_tabs/>
        </div>
    )
}