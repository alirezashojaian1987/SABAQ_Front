import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { IoPencilOutline, IoTrashOutline } from "react-icons/io5";

import styles from "./Children_list.module.scss";
import { getAllChildren } from "../../../../api/api";
import type { Child } from "../../../../types/Child";

export default function Children_list() {
    const [children, setChildren] = useState<Child[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchChildren = async () => {
            try {
                const token = Cookies.get("token");

                if (!token) {
                    setError("توکن پیدا نشد");
                    return;
                }

                const data = await getAllChildren(token);
                setChildren(data);
            } catch (err) {
                console.log(err);
                setError("خطا در دریافت لیست کودکان");
            } finally {
                setLoading(false);
            }
        };

        fetchChildren();
    }, []);

    const formatName = (value?: string | null) => {
        if (!value || value.trim() === "_" ) return "—";
        return value;
    };

    const formatLastLogin = (value?: string | null) => {
        if (!value) return "هنوز وارد نشده";
        const date = new Date(value);
        if (Number.isNaN(date.getTime())) return value;
        return new Intl.DateTimeFormat("fa-IR", {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
        }).format(date);
    };

    return (
        <div className={styles.children_list_page}>
            <header className={styles.page_header}>
                <h1>کودکان</h1>
                <p>لیست کودکان</p>
            </header>

            <section className={styles.table_card}>
                <div className={styles.table_header}>
                    <h2>فهرست کودکان</h2>
                    <span>{children.length} کودک</span>
                </div>

                {loading ? (
                    <div className={styles.state_box}>در حال دریافت اطلاعات...</div>
                ) : error ? (
                    <div className={styles.state_box_error}>{error}</div>
                ) : (
                    <div className={styles.table_wrap}>
                        <table className={styles.table}>
                            <thead>
                                <tr>
                                    <th>نام</th>
                                    <th>فامیل</th>
                                    <th>آخرین لاگین</th>
                                    <th>عملیات</th>
                                </tr>
                            </thead>

                            <tbody>
                                {children.map((child) => (
                                    <tr key={child.username}>
                                        <td>{formatName(child.first_name)}</td>
                                        <td>{formatName(child.last_name)}</td>
                                        <td className={styles.muted_cell}>
                                            {formatLastLogin(child.last_login)}
                                        </td>
                                        <td>
                                            <div className={styles.action_buttons}>
                                                <button type="button" className={styles.edit_button}>
                                                    <IoPencilOutline />
                                                    ویرایش
                                                </button>
                                                <button type="button" className={styles.delete_button}>
                                                    <IoTrashOutline />
                                                    حذف
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}

                                {children.length === 0 && (
                                    <tr>
                                        <td colSpan={4} className={styles.empty_state}>
                                            موردی برای نمایش وجود ندارد
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>
        </div>
    );
}