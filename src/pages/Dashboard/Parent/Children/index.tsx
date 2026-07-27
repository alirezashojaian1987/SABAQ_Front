import styles from "./Children.module.scss";
import { NavLink } from "react-router-dom";
import { FaUser } from "react-icons/fa";

import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { getChildren } from "../../../../api/api.js";
import type { Child } from "../../../../types/Child";

export default function Children(){
    const [children,setChildren]=useState<Child[]>([]);

    useEffect(()=>{
        const fetchChildren=async()=>{
            try{
                const token=Cookies.get("token");
                if(!token) return;

                const data=await getChildren(token);
                setChildren(data);
            }
            catch(error){
                console.log(error);
            }
        };
        fetchChildren();
    },[]);

    return(
        <div className={styles.children_page}>
            <section className={styles.header_section}>
                <h2>فرزند/فرزندان من</h2>
            </section>

            <section className={styles.children_grid}>
                {children.map(child=>(
                    <div className={styles.child_card} key={child.username}>
                        <div className={styles.child_user}>
                            <FaUser className={styles.user_icon}/>
                            <h3>{child.first_name}</h3>
                        </div>
                        <p>آخرین بازدید: <span>{child.last_login}</span></p>
                        <NavLink to="#" className={styles.stat_check}>مشاهده وضعیت</NavLink>
                    </div>
                ))}
            </section>
        </div>
    )
}