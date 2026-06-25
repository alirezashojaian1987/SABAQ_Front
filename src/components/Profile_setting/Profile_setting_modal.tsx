import styles from "./Profile_setting.module.scss";
import { IoClose } from "react-icons/io5";
import { FiUser } from "react-icons/fi";
import { HiOutlineMail } from "react-icons/hi";

type Props={
    isOpen:boolean;
    onClose:()=>void;
}

export default function Profile_settings_modal({isOpen,onClose}:Props){
    if(!isOpen) return null;
    return(
        <div className={styles.overlay}>
            <div className={styles.modal}>
                <button
                    className={styles.close_btn}
                    onClick={onClose}
                >
                    <IoClose/>
                </button>
                
                <h2>ویرایش حساب کاربری</h2>
                <div className={styles.tabs}>
                    <button className={styles.active}>حساب کاربری</button>
                    <button>رمز عبور</button>
                </div>

                <form className={styles.profile_setting_form}>
                    <div className={styles.input_group}>
                        <label htmlFor="">نام کامل</label>
                        <div className={styles.input_wrapper}>
                            <FiUser/>
                            <input type="text" placeholder="نام کامل"/>
                        </div>
                    </div>
                    
                    <div className={styles.input_group}>
                        <div className={styles.input_wrapper}>
                            <FiUser/>
                            <input type="text" placeholder="نام کاربری"/>
                        </div>
                    </div>

                    <div className={styles.input_group}>
                        <div className={styles.input_wrapper}>
                            <HiOutlineMail/>
                            <input type="email" placeholder="ایمیل"/>
                        </div>
                    </div>

                    <button type="button" className={styles.save_btn}>
                        ذخیره تغییرات
                    </button>
                </form>
            </div>
        </div>
    )
}