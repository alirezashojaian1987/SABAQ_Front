import { useMemo, useState } from "react";
import styles from "./Courses_list.module.scss";
import { mock_courses } from "../../../Courses/types/mock_courses";
import type { Course } from "../../../Courses/types/Course.type";
import { IoSearchOutline, IoAddOutline, IoPencilOutline, IoTrashOutline, IoCloseOutline } from "react-icons/io5";

type CourseFormState = {
    title: string;
    description: string;
    teacher: string;
    category: string;
    time: string;
    course_cost: string;
    discount: string;
};

const categoryLabels: Record<string, string> = {
    math: "ریاضی",
    science: "علوم",
    humanities: "علوم انسانی",
    language: "زبان",
    literature: "ادبیات",
};

export default function Courses_list() {
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("all");
    const [isModalOpen, setIsModalOpen] = useState(false);

    const [formData, setFormData] = useState<CourseFormState>({
        title: "",
        description: "",
        teacher: "",
        category: "",
        time: "",
        course_cost: "",
        discount: "",
    });

    const categories = useMemo(() => {
        const uniqueCategories = Array.from(
            new Set(mock_courses.map((course) => course.category))
        );

        return uniqueCategories;
    }, []);

    const filteredCourses = useMemo(() => {
        return mock_courses.filter((course) => {
            const matchesSearch =
                course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                course.teacher.toLowerCase().includes(searchTerm.toLowerCase());

            const matchesCategory =
                selectedCategory === "all" || course.category === selectedCategory;

            return matchesSearch && matchesCategory;
        });
    }, [searchTerm, selectedCategory]);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleOpenModal = () => {
        setIsModalOpen(true);
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
    };

    return (
        <div className={styles.courses_list_page}>
            <header className={styles.page_header}>
                <h1>درس های اضافه شده</h1>
                <p>لیست درس های اضافه شده</p>
            </header>

            <section className={styles.toolbar}>
                <div className={styles.search_box}>
                    <IoSearchOutline className={styles.search_icon} />
                    <input
                        type="text"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="جستجو در درس ها..."
                    />
                </div>

                <div className={styles.filter_box}>
                    <label htmlFor="categoryFilter">دسته بندی</label>
                    <select
                        id="categoryFilter"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        <option value="all">همه دسته ها</option>
                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {categoryLabels[category] ?? category}
                            </option>
                        ))}
                    </select>
                </div>

                <button className={styles.add_button} type="button" onClick={handleOpenModal}>
                    <IoAddOutline />
                    افزودن درس
                </button>
            </section>

            <section className={styles.table_card}>
                <div className={styles.table_header}>
                    <h2>فهرست درس ها</h2>
                    <span>{filteredCourses.length} درس</span>
                </div>

                <div className={styles.table_wrap}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>تایتل</th>
                                <th>نام استاد</th>
                                <th>دسته بندی</th>
                                <th>عملیات</th>
                            </tr>
                        </thead>

                        <tbody>
                            {filteredCourses.map((course: Course) => (
                                <tr key={course.id}>
                                    <td>{course.title}</td>
                                    <td>{course.teacher}</td>
                                    <td>
                                        <span className={styles.category_badge}>
                                            {categoryLabels[course.category] ?? course.category}
                                        </span>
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

                            {filteredCourses.length === 0 && (
                                <tr>
                                    <td colSpan={4} className={styles.empty_state}>
                                        موردی برای نمایش وجود ندارد
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </section>

            {isModalOpen && (
                <div className={styles.modal_overlay} onClick={handleCloseModal}>
                    <div
                        className={styles.modal}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <div className={styles.modal_header}>
                            <h3>افزودن درس جدید</h3>
                            <button type="button" onClick={handleCloseModal}>
                                <IoCloseOutline />
                            </button>
                        </div>

                        <form className={styles.modal_form}>
                            <div className={styles.form_grid}>
                                <div className={styles.form_group}>
                                    <label htmlFor="title">عنوان درس</label>
                                    <input
                                        id="title"
                                        name="title"
                                        type="text"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="عنوان درس"
                                    />
                                </div>

                                <div className={styles.form_group}>
                                    <label htmlFor="teacher">نام استاد</label>
                                    <input
                                        id="teacher"
                                        name="teacher"
                                        type="text"
                                        value={formData.teacher}
                                        onChange={handleChange}
                                        placeholder="نام استاد"
                                    />
                                </div>

                                <div className={styles.form_group}>
                                    <label htmlFor="category">دسته بندی</label>
                                    <input
                                        id="category"
                                        name="category"
                                        type="text"
                                        value={formData.category}
                                        onChange={handleChange}
                                        placeholder="دسته بندی"
                                    />
                                </div>

                                <div className={styles.form_group}>
                                    <label htmlFor="time">مدت زمان</label>
                                    <input
                                        id="time"
                                        name="time"
                                        type="text"
                                        value={formData.time}
                                        onChange={handleChange}
                                        placeholder="مدت زمان درس"
                                    />
                                </div>

                                <div className={styles.form_group}>
                                    <label htmlFor="course_cost">قیمت</label>
                                    <input
                                        id="course_cost"
                                        name="course_cost"
                                        type="text"
                                        value={formData.course_cost}
                                        onChange={handleChange}
                                        placeholder="قیمت"
                                    />
                                </div>

                                <div className={styles.form_group}>
                                    <label htmlFor="discount">تخفیف</label>
                                    <input
                                        id="discount"
                                        name="discount"
                                        type="text"
                                        value={formData.discount}
                                        onChange={handleChange}
                                        placeholder="مقدار تخفیف"
                                    />
                                </div>
                            </div>

                            <div className={styles.form_group_full}>
                                <label htmlFor="description">توضیحات</label>
                                <textarea
                                    id="description"
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    placeholder="توضیح کوتاه برای درس"
                                />
                            </div>

                            <div className={styles.modal_actions}>
                                <button type="button" className={styles.cancel_button} onClick={handleCloseModal}>
                                    انصراف
                                </button>
                                <button type="button" className={styles.submit_button}>
                                    ثبت درس
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}