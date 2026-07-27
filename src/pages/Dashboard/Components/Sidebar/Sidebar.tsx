import { NavLink } from "react-router-dom";
import styles from "./Sidebar.module.scss";
import { useAuth } from "../../../../Context/AuthContext";
import type { Role } from "../../../../types/user";

import { IoIosSettings } from "react-icons/io";
import { BiLogOut } from "react-icons/bi";
import { TbLogin } from "react-icons/tb";

import { BiHomeAlt2 } from "react-icons/bi";
import { FaChildren } from "react-icons/fa6";
import { BiReceipt } from "react-icons/bi";
import { TbSchool } from "react-icons/tb";

import { MdOutlineAdminPanelSettings } from "react-icons/md";
import { GoBook } from "react-icons/go";
import { MdOutlineShield } from "react-icons/md";
import { FaUserFriends } from "react-icons/fa";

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
            path:"/",
            icon:<BiHomeAlt2 className={styles.nav_icon}/>
        },
    ]

    const teacher_links:LinkItem[]=[
        {title:"درس ها", path:"/courses"},
        {title:"درباره ما", path:"/about_us"},
    ];

    const parent_links:LinkItem[]=[
        {title:"خانه", path:"/parent/dashboard", icon:<BiHomeAlt2 className={styles.nav_icon}/>},
        {title:"فرزند/فرزندان من", path:"/parent/dashboard/children", icon:<FaChildren className={styles.nav_icon}/>},
        {title:"سوابق مالی", path:"/parent/dashboard/transactions", icon:<BiReceipt className={styles.nav_icon}/>},
    ];

    const child_links:LinkItem[]=[
        {
            title:"درس های خریداری شده",
            path:"/child/dashboard",
            icon:<TbSchool className={styles.nav_icon}/>
        },
    ];

    const admin_links:LinkItem[]=[
        {title:"خانه", path:"/admin/dashboard", icon:<BiHomeAlt2 className={styles.nav_icon}/>,},
        {title:"پنل ادمین سایت", path:"/admin/dashboard/admin_panel", icon:<MdOutlineAdminPanelSettings className={styles.nav_icon}/>,},
        {title:"درس های تعریف شده", path:"/admin/dashboard/courses_list", icon:<GoBook className={styles.nav_icon}/>,},
        {title:"اساتید", path:"/admin/dashboard/teachers_list", icon:<TbSchool className={styles.nav_icon}/>,},
        {title:"کودکان", path:"/admin/dashboard/children_list", icon:<FaChildren className={styles.nav_icon}/>,},
        {title:"والدین", path:"/admin/dashboard/parents_list", icon:<FaUserFriends className={styles.nav_icon}/>,},
        {title:"ادمین ها", path:"/admin/dashboard/admins_list", icon:<MdOutlineShield className={styles.nav_icon}/>,},
    ]

    const getLinksByRole=(role:Role):LinkItem[]=>{
        switch(role){
            case "teacher":
                return [...teacher_links];
            case "child":
                return [...child_links];
            case "parent":
                return [...parent_links];
            case "admin":
                return [...admin_links];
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