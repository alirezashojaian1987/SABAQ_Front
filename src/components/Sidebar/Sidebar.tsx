import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.scss";
import { useAuth } from "../../Context/AuthContext";
import type { Role } from "../../types/user";

import { IoIosSettings } from "react-icons/io";
import { BiLogOut } from "react-icons/bi";
import { TbLogin } from "react-icons/tb";

import { BiHomeAlt2 } from "react-icons/bi";
import { FaChildren } from "react-icons/fa6";
import { BiReceipt } from "react-icons/bi";
import { TbSchool } from "react-icons/tb";

import { useState } from "react";
import Profile_setting_modal from "../Profile_setting/Profile_setting_modal";

export default function Sidebar(){
    type LinkItem={
        title:string;
        path:string;
        icon?:React.ReactNode;
    }

    const {user}=useAuth();

    const base_links:LinkItem[]=[
        {
            title:"خانه",
            path:"/dashboard",
            icon:<BiHomeAlt2 className={styles.nav_icon}/>
        },
    ]

    const teacher_links:LinkItem[]=[
        {title:"دوره ها", path:"/courses"},
        {title:"درباره ما", path:"/about_us"},
    ];

    const parent_links:LinkItem[]=[
        {title:"فرزند های من", path:"/dashboard/children", icon:<FaChildren className={styles.nav_icon}/>},
        {title:"تراکنش ها", path:"/dashboard/transactions", icon:<BiReceipt className={styles.nav_icon}/>},
        {title:"دوره های خریداری شده", path:"/dashboard/purchased_courses",icon:<TbSchool className={styles.nav_icon}/>},
    ];

    const child_links:LinkItem[]=[
        {title:"دوره ها", path:"/courses"},
        {title:"درباره ما", path:"/about_us"},
    ];

    const getLinksByRole=(role:Role):LinkItem[]=>{
        switch(role){
            case "teacher":
                return [...base_links,...teacher_links];
            case "child":
                return [...base_links,...child_links];
            case "parent":
                return [...base_links,...parent_links];
            default:
                return base_links;
        }
    };

    const links=user ? getLinksByRole(user.role):base_links;

    const isLogged=!!user;

    const [isSettingsOpen,set_isSettingsOpen]=useState(false);

    return(
        <aside className={styles.sidebar}>
            <div className={styles.header_section}>
                <div className={styles.user_info}>
                    <h3 className={styles.user_name}>{user?.username}</h3>
                    <small className={styles.phone_number}>{user?.phone_number}</small>
                </div>

                <div className={styles.actions}>
                    <IoIosSettings className={styles.settings_icon} onClick={()=>set_isSettingsOpen(true)} />
                    {isLogged ? (<BiLogOut className={styles.logout_icon} />):(<TbLogin className={styles.login_icon}/>)}
                </div>
            </div>

            <div className={styles.line}></div>

            <div className={styles.navigation_links}>
                {links.map(link=>(
                    <NavLink
                        key={link.path}
                        to={link.path}
                        className={({ isActive }) => isActive ? styles.activeLink : ""}
                    >
                        {link.icon && <span className={styles.icon_wrapper}>{link.icon}</span>}
                        {link.title}
                    </NavLink>
                ))}
            </div>
            <Profile_setting_modal isOpen={isSettingsOpen} onClose={()=>set_isSettingsOpen(false)}/>
        </aside>
    )
}