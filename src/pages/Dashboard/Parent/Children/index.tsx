import styles from "./Children.module.scss";
import { NavLink } from "react-router-dom";
import { FaUser } from "react-icons/fa";

export default function Children(){
    //Mock datas, will be removed later.
    const children=[
        {
            id:1,
            username:"Ali",
            last_login:"1405/03/20",
        },

        {
            id:2,
            username:"Mmd",
            last_login:"1405/03/21",
        }
    ];

    return(
        <div className={styles.children_page}>
            <section className={styles.header_section}>
                <h2>فرزندان من</h2>
            </section>

            <section className={styles.children_grid}>
                {children.map(child=>(
                    <div className={styles.child_card} key={child.id}>
                        <div className={styles.child_user}>
                            <FaUser className={styles.user_icon}/>
                            <h3>{child.username}</h3>
                        </div>
                        <p>اخرین بازدید: <span>{child.last_login}</span></p>
                        <NavLink to="#" className={styles.stat_check}>مشاهده وضعیت</NavLink>
                    </div>
                ))}
            </section>
        </div>
    )
}