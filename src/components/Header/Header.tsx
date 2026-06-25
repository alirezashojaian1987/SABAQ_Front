import style from "./Header.module.scss";
import logo from "./Academy_logo.png";
import Modal from "../modal.tsx";
import {useEffect, useRef, useState} from "react";
import {getNewToken, getToken, getUserInfo, logout} from "../../api/api.js"
import {toastComp} from "../toast/toast-comp";
import Cookies from "js-cookie";
import { NavLink } from "react-router-dom";

export default function Header({user, styles}) {
    const [loginModal, openLoginModal] = useState(false)
    const [showPass, setShowPass] = useState(false)
    const [loginForm, setLoginForm] = useState({
        username: "",
        password: ""
    })
    const userState = useRef(false)
    const [userInfo, setUserInfo] = useState({
        username: "",
        first_name: "",
        last_name: "",
        email: "",
        role: "",
        job_status: "",
        phone_number: "",
        description: "",
        age: ""
    })


    useEffect(() => {
        if (userState.current) {
            return
        }
        const token = Cookies.get("token");
        if (token) {
            userState.current = true
            getInfo()
        }
    })

    const getInfo = async () => {
        const showError = (msg) => toastComp.error(msg);

        try {
            const token = Cookies.get("token");
            const res = await getUserInfo(token);
            setUserInfo(res);
            user(res);
            user(res);
        } catch (error) {
            if (error.response) {
                const status = error.response.status;

                if (status === 401) {
                    const refreshToken = Cookies.get("refresh");
                    if (!refreshToken) {
                        showError("زمان دسترسی شما به پایان رسیده ، لطفا دوباره وارد شوید.");
                        userState.current = false;
                        return;
                    }

                    try {
                        const newTokens = await getNewToken({refresh: refreshToken});
                        Cookies.set("token", newTokens.access, {secure: true, sameSite: "Strict"});
                        Cookies.set("refresh", newTokens.refresh, {secure: true, sameSite: "Strict"});

                        await getInfo();
                    } catch (refreshError) {
                        handleRequestError(refreshError);
                    }

                } else if (status === 403) {
                    showError("شما دسترسی به این بخش از سامانه رو ندارید.");
                } else if (status >= 500) {
                    showError("خطای سرور ، لطفا بعدا تلاش کنید.");
                } else {
                    showError("مشکلی پیش آمد، لطفا با ادمین تماس بگیرید.");
                }
            } else {
                handleRequestError(error);
            }
        }
    };

    const handleRequestError = (error: unknown) => {
        if (error.request) {
            toastComp.error("ارتباط با سرور برقرار نشد");
        } else {
            toastComp.error("مشکلی پیش آمد، لطفا با ادمین تماس بگیرید.");
        }
        console.log(error);
    };

    const handleChange = (e) => {
        setLoginForm((prev) => ({
            ...prev,
            [e.target.name]: e.target.value,
        }));
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await getToken(loginForm)
            Cookies.set("token", res.access, {secure: true, sameSite: "Strict"})
            Cookies.set("refresh", res.refresh, {secure: true, sameSite: "Strict"})
            userState.current = true
            getInfo()
            toastComp.success("شما با موفقیت وارد حساب کاربری خود شدید.")
        } catch (error) {
            if (error.response) {
                const status = error.response.status;
                if (status === 401) {
                    toastComp.error("نام کاربری یا رمز اشتباه است.")

                } else if (status === 403) {
                    toastComp.error("شما دسترسی به این بخش از سامانه رو ندارید.")
                } else if (status >= 500) {
                    toastComp.error("خطای سرور ، لطفا بعدا تلاش کنید.")
                } else {
                    toastComp.error("مشکلی پیش آمد، لطفا با ادمین تماس بگیرید.")
                }

            } else if (error.request) {
                toastComp.error("ارتباط با سرور برقرار نشد")
            } else {
                toastComp.error("مشکلی پیش آمد، لطفا با ادمین تماس بگیرید.")
            }

            console.log(error);
        }
    }

    const clearAuth = () => {
        Cookies.remove("token");
        Cookies.remove("refresh");
        userState.current = false;
        setUserInfo({
            age: "",
            description: "",
            email: "",
            first_name: "",
            job_status: "",
            last_name: "",
            phone_number: "",
            role: "",
            username: ""
        })
        user(null);
    };

    const handleLogout = async () => {
        const refresh = Cookies.get("refresh");

        try {
            if (refresh) {
                await logout(refresh);
            }

            clearAuth();
            toastComp.success("شما با موفقیت از حساب کاربری خود خارج شدید.");

        } catch (error) {

            if (error.response?.status === 401) {
                try {
                    const refreshToken = Cookies.get("refresh");

                    if (!refreshToken) {
                        clearAuth();
                        toastComp.error("زمان دسترسی شما به پایان رسیده ، لطفا دوباره وارد شوید.");
                        return;
                    }

                    const newTokens = await getNewToken({refresh: refreshToken});

                    Cookies.set("token", newTokens.access, {secure: true, sameSite: "Strict"});
                    Cookies.set("refresh", newTokens.refresh, {secure: true, sameSite: "Strict"});

                    // دوباره logout
                    await logout(newTokens.refresh);

                    clearAuth();
                    toastComp.success("شما با موفقیت از حساب کاربری خود خارج شدید.");

                } catch (refreshError) {
                    clearAuth();
                    toastComp.error("جلسه شما منقضی شده است.");
                    console.log(refreshError);
                }

            } else if (error.request) {
                toastComp.error("ارتباط با سرور برقرار نشد");
            } else {
                toastComp.error("مشکلی پیش آمد، لطفا با ادمین تماس بگیرید.");
            }

            console.log(error);
        }
    };

    const loginContent = (
        <form onSubmit={handleLoginSubmit} className="w-full flex flex-col justify-start items-center gap-3">
            <div className="w-full flex flex-col justify-center items-start gap-2">
                <label>نام کاربری</label>
                <input name="username" onChange={handleChange} value={loginForm.username} type="text"
                       className="border-[#D4D5D8] border-2 rounded outline-[#1566C6] py-1 px-3 w-full"/>
            </div>

            <div className="w-full flex flex-col justify-center items-start gap-2">
                <label>پسورد</label>
                <div className="w-full flex justify-between items-center gap-1">
                    <input onChange={handleChange} value={loginForm.password} name="password"
                           type={!showPass ? "password" : "text"}
                           className="border-[#D4D5D8] border-2 rounded outline-[#1566C6] py-1 px-3 w-full"/>
                    <button type="button" className="border-[#1566C6] border-2 h-full py-1 px-2 rounded"
                            onClick={() => {
                                setShowPass(!showPass)
                            }}>👁️
                    </button>
                </div>
            </div>

            <button type="submit" className="bg-[#1566C6] text-white px-5 py-2 rounded w-full">ورود</button>

            <div className="text-sm flex justify-between items-center w-full">
                <span>حساب کاربری ندارید؟</span>
                <NavLink to="/register">ساخت حساب کاربری</NavLink>
            </div>
        </form>
    )

    return (
        <>
            <header className={style.header}>
                <div className={style.right}>
                    <NavLink to="/">
                        <img src={logo} alt="سبق" className="w-[50px] h-[50px]"/>
                    </NavLink>
                </div>

                <div className={style.left}>
                    <NavLink to="#" className={style.courses_link}>
                        <svg xmlns="http://www.w3.org/2000/svg" width={25} fill="none" viewBox="0 0 24 24"
                             strokeWidth={1.5}
                             stroke="currentColor" className="size-6">
                            <path strokeLinecap="round" strokeLinejoin="round"
                                  d="M4.26 10.147a60.438 60.438 0 0 0-.491 6.347A48.62 48.62 0 0 1 12 20.904a48.62 48.62 0 0 1 8.232-4.41 60.46 60.46 0 0 0-.491-6.347m-15.482 0a50.636 50.636 0 0 0-2.658-.813A59.906 59.906 0 0 1 12 3.493a59.903 59.903 0 0 1 10.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.717 50.717 0 0 1 12 13.489a50.702 50.702 0 0 1 7.74-3.342M6.75 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm0 0v-3.675A55.378 55.378 0 0 1 12 8.443m-7.007 11.55A5.981 5.981 0 0 0 6.75 15.75v-1.5"/>
                        </svg>
                        دوره ها
                    </NavLink>
                    {!userState.current ?
                        <button className={`${style.login_btn} px-4`} onClick={() => {
                            openLoginModal(true)
                        }}>ورود
                        </button> : <div className="relative inline-block text-left group">
                            {/* دکمه اصلی */}
                            <button className={`${style.login_btn} px-4`}>
                                {userInfo.first_name} {userInfo.last_name}
                            </button>

                            {/* محتوای دراپ‌داون */}
                            <div
                                className="absolute left-0 mt-2 w-56 bg-white border rounded shadow-lg opacity-0 invisible group-hover:visible group-hover:opacity-100 transition-all duration-200">
                                <ul className="flex flex-col">
                                    <li className={`${styles.li_drop} flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer`}>
                                        <svg width={30} height={30} xmlns="http://www.w3.org/2000/svg" fill="none"
                                             viewBox="0 0 24 24"
                                             strokeWidth={1.5} stroke="currentColor" className="size-6 ml-3">
                                            <path strokeLinecap="round" strokeLinejoin="round"
                                                  d="M10.5 6h9.75M10.5 6a1.5 1.5 0 1 1-3 0m3 0a1.5 1.5 0 1 0-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 0 1-3 0m3 0a1.5 1.5 0 0 0-3 0m-9.75 0h9.75"/>
                                        </svg>
                                        پروفایل
                                    </li>
                                    <li className={`${styles.li_drop} flex items-center hover:bg-gray-100 cursor-pointer text-red-600`}>
                                        <button onClick={handleLogout}
                                                className={`${styles.li_drop} flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer text-red-600`}>
                                            <svg width={30} height={30} xmlns="http://www.w3.org/2000/svg" fill="none"
                                                 viewBox="0 0 24 24"
                                                 strokeWidth={1.5} stroke="currentColor" className="size-6 ml-3">
                                                <path strokeLinecap="round" strokeLinejoin="round"
                                                      d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15"/>
                                            </svg>

                                            خروج از حساب
                                        </button>
                                    </li>
                                </ul>
                            </div>
                        </div>}
                    <Modal
                        isOpen={loginModal}
                        onClose={() => openLoginModal(false)}
                        header="ورود به حساب کاربری"
                        content={loginContent}
                    />
                </div>
            </header>
        </>
    )
}