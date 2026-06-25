import styles from "./Course_card.module.scss";
import {toastComp} from "../toast/toast-comp";

type Card_props = {
    img_src: string;
    title: string;
    teacher: string;
    time: string;
    old_cost: string;
    new_cost: string;
    offer: string;
    page: string;
}

export default function Course_card({img_src, title, teacher, time, old_cost, new_cost, offer, page}: Card_props) {
    return (
        <>
            <div className={styles.course_card_info} onClick={() => {
                toastComp.info("ما به صفحه ی محصول منتقل شدیم.")
            }}>
                <div className={styles.course_img}>
                    <img src={img_src}/>
                </div>

                <div className="w-full flex flex-col justify-between items-center h-[120px]">
                    <div className="w-full flex justify-start items-center gap-1 h-[50px]">
                        <h4>{title}</h4>
                    </div>

                    <div className="w-full flex flex-col justify-start items-center gap-1">
                        <div className="w-full flex justify-start items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5}
                                 stroke="currentColor" className="size-6" width={20} height={20} color="#555">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                      d="M17.982 18.725A7.488 7.488 0 0 0 12 15.75a7.488 7.488 0 0 0-5.982 2.975m11.963 0a9 9 0 1 0-11.963 0m11.963 0A8.966 8.966 0 0 1 12 21a8.966 8.966 0 0 1-5.982-2.275M15 9.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"/>
                            </svg>
                            <p>{teacher}</p>
                        </div>
                        <div className="w-full flex justify-start items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5}
                                 stroke="currentColor" className="size-6" width={20} height={20} color="#555">
                                <path strokeLinecap="round" strokeLinejoin="round"
                                      d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"/>
                            </svg>
                            <p>{time}</p>
                        </div>
                    </div>
                </div>

                <div className={styles.line}></div>

                <div className="w-full flex flex-row justify-between items-center pt-2">
                    <div className="flex gap-2 justify-center items-center">
                        <span className={styles.befor}>{old_cost}</span>
                        <span className={styles.after}>{new_cost}</span>
                    </div>
                    <div className={styles.offer}>
                        <span>{offer}</span>
                    </div>
                </div>
            </div>
        </>
    )
}