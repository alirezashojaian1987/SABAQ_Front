import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import { IoPencilOutline, IoTrashOutline } from "react-icons/io5";

import styles from "./Parents_list.module.scss";
import { getAllParents } from "../../../../api/api";
import type { Parent } from "../../../../types/Parent";

export default function Parents_list() {
    const [parents, setParents] = useState<Parent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchParents = async () => {
            try {
                const token = Cookies.get("token");

                if (!token) {
                    setError("توکن پیدا نشد");
                    return;
                }

                const data = await getAllParents(token);
                setParents(data);
            } catch (err) {
                console.log(err);
                setError("خطا در دریافت لیست والدین");
            } finally {
                setLoading(false);
            }
        };

        fetchParents();
    }, []);

    const formatName = (value?: string | null) => {
        if (!value || value.trim() === "_") return "—";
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
        <div className={styles.parents_list_page}>
            <header className={styles.page_header}>
                <h1>والدین</h1>
                <p>لیست والدین</p>
            </header>

            <section className={styles.table_card}>
                <div className={styles.table_header}>
                    <h2>فهرست والدین</h2>
                    <span>{parents.length} والد</span>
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
                                    <th>شماره تلفن</th>
                                    <th>عملیات</th>
                                </tr>
                            </thead>

                            <tbody>
                                {parents.map((parent) => (
                                    <tr key={parent.username}>
                                        <td>{formatName(parent.first_name)}</td>
                                        <td>{formatName(parent.last_name)}</td>
                                        <td className={styles.muted_cell}>
                                            {formatLastLogin(parent.last_login)}
                                        </td>
                                        <td>{parent.phone_number || "—"}</td>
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

                                {parents.length === 0 && (
                                    <tr>
                                        <td colSpan={5} className={styles.empty_state}>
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