import { mock_categories } from "../../types/mock_categories";

import styles from "./Courses_options.module.scss";

type Props={

    search:string;

    set_search:React.Dispatch<
        React.SetStateAction<string>
    >;

    selected_categories:string[];

    set_sel_categories:React.Dispatch<
        React.SetStateAction<string[]>
    >;

    sort:"default"|"popular"|"newest";

    set_sort:React.Dispatch<
        React.SetStateAction<
            "default"|"popular"|"newest"
        >
    >;
}

export default function Courses_options({
        search,
        set_search,
        selected_categories,
        set_sel_categories,
        sort,
        set_sort
    }:Props){

    const handleCategoryToggle=(category:string)=>{
        if(selected_categories.includes(category)){
            set_sel_categories(prev=>
                prev.filter(item=>item!==category)
            );
        }
        else{
            set_sel_categories(prev=>[
                ...prev,
                category,
            ]);
        }
    };

    return(
        <div className={styles.right_container}>
            <input
                type="search"
                className={styles.search_course}
                placeholder="درس موردنظر را جست‌وجو کنید🔍"
                value={search}
                onChange={(e)=>set_search(e.target.value)}
            />

            <aside className={styles.courses_category_sidebar}>
                <h3>دسته‌بندی</h3>

                <div className={styles.line}></div>

                <div className={styles.category_list}>
                    {mock_categories.map(category=>(
                        <label key={category.id} className={styles.option}>
                            <input
                                type="checkbox"
                                checked={selected_categories.includes(category.value)}
                                onChange={()=>
                                    handleCategoryToggle(category.value)
                                }
                            />
                            <span>{category.title}</span>
                        </label>
                    ))}
                </div>
            </aside>

            <aside className={styles.sort_courses_sidebar}>
                <h3>مرتب‌سازی</h3>

                <div className={styles.line}></div>

                <div className={styles.sort_list}>
                    <label className={styles.option}>
                        <input
                            type="radio"
                            name="sort"
                            checked={sort==="default"}
                            onChange={()=>set_sort("default")}
                        />
                        <span>پیش‌فرض</span>
                    </label>

                    <label className={styles.option}>
                        <input
                            type="radio"
                            name="sort"
                            checked={sort==="popular"}
                            onChange={()=>set_sort("popular")}
                        />
                        <span>پرطرفدارترین</span>
                    </label>

                    <label className={styles.option}>
                        <input
                            type="radio"
                            name="sort"
                            checked={sort==="newest"}
                            onChange={()=>set_sort("newest")}
                        />
                        <span>جدیدترین</span>
                    </label>
                </div>
            </aside>
        </div>
    )
}