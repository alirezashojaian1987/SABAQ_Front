import style from "./Header.module.scss";
import main_logo from "../../assets/main_logo/main_logo.png";

import Modal from "../modal.tsx";
import { useState } from "react";
import { getNewToken, getToken, logout } from "../../api/api.js"
import { toastComp } from "../toast/toast-comp";
import Cookies from "js-cookie";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../Context/AuthContext.tsx";

export default function Header({ styles }) {
    const [loginModal, openLoginModal] = useState(false)
    const [showPass, setShowPass] = useState(false)
    const [loginForm, setLoginForm] = useState({
        username: "",
        password: ""
    })

    const {user, refreshUser}=useAuth();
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
            
            await refreshUser();
            
            openLoginModal(false);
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

        refreshUser();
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
        <form onSubmit={handleLoginSubmit} className="flex flex-col items-center justify-start w-full gap-3">
            <div className="flex flex-col items-start justify-center w-full gap-2">
                <label>نام کاربری</label>
                <input name="username" onChange={handleChange} value={loginForm.username} type="text"
                       className="border-[#D4D5D8] border-2 rounded outline-[#1566C6] py-1 px-3 w-full"/>
            </div>

            <div className="flex flex-col items-start justify-center w-full gap-2">
                <label>رمز عبور</label>
                <div className="flex items-center justify-between w-full gap-1">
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

            <div className="flex items-center justify-between w-full text-sm">
                <span>حساب کاربری ندارید؟</span>
                <NavLink to="/register">ایجاد حساب کاربری</NavLink>
            </div>
        </form>
    )

    return (
        <>
            <header className={style.header}>
                <div className={style.right}>
                    <NavLink to="/">
                        <img src={main_logo} alt="" className="w-[50px] h-[50px]"/>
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
                        درس ها
                    </NavLink>
                    {!user ?
                        <button className={`${style.login_btn} px-4`} onClick={() => {
                            openLoginModal(true)
                        }}>ورود
                        </button> : <div className="relative inline-block text-left group">
                            {/* دکمه اصلی */}
                            <button className={`${style.login_btn} px-4`}>
                                {user.first_name} {user.last_name}
                            </button>

                            {/* محتوای دراپ‌داون */}
                            <div
                                className="absolute left-0 invisible w-56 mt-2 transition-all duration-200 bg-white border rounded shadow-lg opacity-0 group-hover:visible group-hover:opacity-100">
                                <ul className="flex flex-col">
                                    <li className={`${styles.li_drop} flex items-center px-4 py-2 hover:bg-gray-100 cursor-pointer`}>
                                        <svg width={30} height={30} xmlns="http://www.w3.org/2000/svg" fill="none"
                                             viewBox="0 0 24 24"
                                             strokeWidth={1.5} stroke="currentColor" className="ml-3 size-6">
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
                                                 strokeWidth={1.5} stroke="currentColor" className="ml-3 size-6">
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