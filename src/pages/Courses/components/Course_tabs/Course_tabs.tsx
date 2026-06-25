import styles from "./Course_tabs.module.scss";
import { useState } from "react";
import { FileText, ClipboardList, Link as LinkIcon, MessageCircle } from "lucide-react";

export default function Course_tabs(){
    const [activeTab,setActiveTab]=useState("desc");
    return(
        <div className={styles.tabs_wrapper}>
            <div className={styles.tabs_header}>
                <div className={styles.tabs}>
                    <button
                        className={`${styles.tab} ${activeTab==="desc" ? styles.active : ""}`}
                        onClick={()=>setActiveTab("desc")}
                    >
                        <FileText size={18}/>
                        توضیحات
                    </button>

                    <button
                        className={`${styles.tab} ${activeTab==="homework" ? styles.active : ""}`}
                        onClick={()=>setActiveTab("homework")}
                    >
                        <ClipboardList size={18}/>
                        تمرینات
                    </button>

                    <button
                        className={`${styles.tab} ${activeTab==="links" ? styles.active : ""}`}
                        onClick={()=>setActiveTab("links")}
                    >
                        <LinkIcon size={18}/>
                        منابع
                    </button>

                    <button
                        className={`${styles.tab} ${activeTab==="comments" ? styles.active : ""}`}
                        onClick={()=>setActiveTab("comments")}
                    >
                        <MessageCircle size={18}/>
                        نظرات
                    </button>
                </div>
            </div>

            <div key={activeTab} className={styles.content}>
                {activeTab==="desc" && (
                    <>
                        <h2 className={styles.lesson_title}>معرفی دوره</h2>

                        <p className={styles.lesson_text}>
                            در این جلسه با ساختار کلی دوره، نحوه انجام
                            پروژه‌ها، مسیر یادگیری و ابزارهای مورد نیاز
                            آشنا می‌شوید.
                        </p>

                        <div className={styles.meta}>
                            <span className={styles.badge}>
                                ⏱ 15 دقیقه
                            </span>

                            <span className={styles.badge}>
                                📚 فصل اول
                            </span>

                            <span className={styles.badge}>
                                🎥 ویدیو HD
                            </span>
                        </div>
                    </>
                )}

                {activeTab==="homework" &&(
                    <>
                        <h2 className={styles.lesson_title}>
                            تمرین جلسه
                        </h2>

                        <ul className={styles.homework_list}>
                            <li>✓ نصب ابزارهای مورد نیاز</li>
                            <li>✓ ساخت پروژه اولیه</li>
                            <li>✓ ارسال خروجی در پنل کاربری</li>
                        </ul>
                    </>
                )}

                {activeTab==="links" &&(
                    <>
                        <h2 className={styles.lesson_title}>
                            منابع و فایل‌ها
                        </h2>

                        <div className={styles.meta}>
                            <span className={styles.badge}>
                                📄 فایل پروژه
                            </span>

                            <span className={styles.badge}>
                                🌐 مستندات رسمی
                            </span>
                        </div>
                    </>
                )}

                {activeTab==="comments" &&(
                    <>
                        <h2 className={styles.lesson_title}>
                            نظرات کاربران
                        </h2>

                        <div className={styles.comment}>
                            <strong>علی</strong>

                            <p>
                                توضیحات درس خیلی خوب و کامل بود.
                            </p>
                        </div>

                        <div className={styles.comment}>
                            <strong>محمد</strong>

                            <p>
                                لطفاً مثال‌های بیشتری اضافه کنید.
                            </p>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}