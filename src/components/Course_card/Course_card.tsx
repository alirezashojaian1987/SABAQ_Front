import styles from "./Course_card.module.scss";
import { IoTimeOutline, IoPeopleOutline, IoStar, IoPersonOutline } from "react-icons/io5";
import type { Course } from "../../pages/Courses/types/Course.type";

type Card_props=Course;

export default function Course_card({
        id,
        img_src, 
        title,
        description,
        teacher,
        student_count,
        time,
        course_cost,
        discount,
        rate,
    }:Card_props){

    const formatPrice=(price?:number)=>{
        if(price===undefined) return "";
        return price.toLocaleString("fa-IR");
    };

    const calc_discount=()=>{
        if(course_cost===undefined) return undefined;
        if(!discount) return course_cost;
        return Math.round(course_cost*(1-discount/100));
    }

    return (
        <div className={styles.course_card_info} onClick={()=>{console.log(id);}}>
            <div className={styles.course_img}>
                <img src={img_src} alt="course_pic"/>
            </div>

            <div className={styles.content}>
                <h4>{title}</h4>

                <p className={styles.description}>
                    {description}
                </p>

                <div className={styles.meta}>
                    <div className={styles.item}>
                        <IoPersonOutline/>
                        <span>{teacher}</span>
                    </div>

                    <div className={styles.item}>
                        <IoTimeOutline/>
                        <span>{time}</span>
                    </div>
                </div>

                <div className={styles.bottom_info}>
                    <div className={styles.rate}>
                        <IoStar/>
                        <span>{rate ?? "-"}</span>
                    </div>

                    <div className={styles.students}>
                        <IoPeopleOutline/>
                        <span>{student_count}</span>
                    </div>
                </div>
            </div>

            <div className={styles.line}></div>

            <div className={styles.card_footer}>

                {discount && (
                    <div className={styles.discountBox}>
                        %{discount}
                    </div>
                )}

                <div className={styles.priceSection}>
                    {course_cost ? (
                    <>
                        {discount ? (
                            <>
                                <span className={styles.oldPrice}>
                                    {formatPrice(course_cost)} تومان
                                </span>

                                <span className={styles.newPrice}>
                                    {formatPrice(calc_discount())} تومان
                                </span>
                            </>
                        ) : (
                            <span className={styles.newPrice}>
                                {formatPrice(course_cost)} تومان
                            </span>
                        )}
                    </>
                ) : (
                    <span className={styles.newPrice}>
                        رایگان
                    </span>
                )}
                </div>
            </div>
        </div>
    );
}