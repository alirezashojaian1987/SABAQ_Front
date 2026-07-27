import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import styles from "./Register_page.module.scss";
import { toastComp } from "../../components/toast/toast-comp";
import { useState } from "react";

import { registerUser } from "../../api/api";

export default function Register_page(){
    const [formData,setformData]=useState({
        username:"",
        name:"",
        lastname:"",
        phone:"",
        email:"",
        job:"",
        password:"",
        password_con:""
    });

    const [errors,setErrors]=useState({
        username:false,
        name:false,
        lastname:false,
        phone:false,
        phone_input_is_NotNum:false,
        email:false,
        password:false,
        password_con:false,
        passwordMatch:false,
    });

    const handleChange=(e:React.ChangeEvent<HTMLInputElement>)=>{
        const {name,value}=e.target;
        setformData(prev=>({...prev,[name]:value}));

        setErrors(prev=>({
            ...prev,[name]:false,
            ...(name==='password' || name==='password_con' ? {passwordMatch:false}:{})
        }))
    };

    const phone_input_isNum=(phone:string):boolean=>{
        const is_numRegex = /^\d+$/;
        return is_numRegex.test(phone);
    }


    const handle_submit=async(e:React.FormEvent)=>{
        e.preventDefault();

        const new_errors={
            username:!formData.username,
            name:!formData.name,
            lastname:!formData.lastname,
            phone:!formData.phone,
            phone_input_is_NotNum:!phone_input_isNum(formData.phone),
            email:!formData.email,
            password:!formData.password,
            password_con:!formData.password_con,
            passwordMatch: formData.password !== formData.password_con,
        };

        setErrors(new_errors);

        if(new_errors.username){
            toastComp.error("لطفا یک نام کاربری وارد کنید");
            return;
        }

        if(new_errors.name){
            toastComp.error("لطفا نام خود را وارد کنید");
            return;
        }

        if(new_errors.lastname){
            toastComp.error("لطفا نام خانوادگی خود را وارد کنید");
            return;
        }

        if(new_errors.phone){
            toastComp.error("لطفا تلفن همراه خود را وارد کنید");
            return;
        }

        if(new_errors.phone_input_is_NotNum){
            toastComp.error("شماره موبایل باید فقط شامل اعداد باشد!");
            return;
        }

        if(new_errors.email){
            toastComp.error("لطفا ایمیل خود را وارد کنید");
            return;
        }

        if(new_errors.password){
            toastComp.error("لطفا یک رمز وارد کنید");
            return;
        }

        if(new_errors.password_con){
            toastComp.error("تکرار رمز الزامی است");
            return;
        }

        if(!new_errors.password && new_errors.passwordMatch){
            toastComp.error("رمز ها یکسان نیستند");
            return;
        }

        try{
            const payload={
                username:formData.username,
                email:formData.email,
                first_name:formData.name,
                last_name:formData.lastname,
                phone_number:formData.phone,
                job_status:formData.job,
                password:formData.password,
            };

            await registerUser(payload);

            toastComp.success("ثبت نام با موفقیت انجام شد.");

            setformData({
                username:"",
                name:"",
                lastname:"",
                phone:"",
                email:"",
                job:"",
                password:"",
                password_con:""
            });
        }
        catch(error){
            console.log(error);

            const message =
                error.response?.data?.username?.[0] ||
                error.response?.data?.phone_number?.[0] ||
                error.response?.data?.email?.[0] ||
                error.response?.data?.detail ||
                "ثبت نام انجام نشد";

            toastComp.error(message);
        }
    };

    return(
        <>
            <Header/>
            <form onSubmit={handle_submit} action="" className={styles.register_form}>
                <h1>ایجاد حساب کاربری</h1>
                <hr/>

                <label htmlFor="username">نام کاربری (ضروری)</label>
                <input 
                    type="text"
                    name="username"
                    id="username"
                    value={formData.username}
                    onChange={handleChange}
                    placeholder={errors.username ? "نام کاربری الزامی است" : ""}
                    className={`${styles.username_input} ${errors.username ? styles.error_input : ""}`}
                />

                <label htmlFor="name">نام (ضروری)</label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={errors.name ? "نام الزامی است" : ""}
                    className={`${styles.name_input} ${errors.name ? styles.error_input : ""}`}
                />

                <label htmlFor="lastname">نام خانوادگی (ضروری)</label>
                <input 
                    type="text"
                    name="lastname"
                    id="lastname" 
                    value={formData.lastname}
                    onChange={handleChange}
                    placeholder={errors.lastname ? "نام خانوادگی الزامی است" : ""}
                    className={`${styles.lname_input} ${errors.lastname ? styles.error_input : ""}`}
                />

                <label htmlFor="phone">شماره موبایل (ضروری)</label>
                <input
                    type="text"
                    name="phone"
                    id="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={errors.phone ? "شماره موبایل الزامی است" : ""}
                    className={`${styles.phone_input} ${errors.phone || errors.phone_input_is_NotNum ? styles.error_input: ""}` }
                />

                <label htmlFor="email">ایمیل (ضروری)</label>
                <input
                    type="text"
                    name="email"
                    id="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={errors.email ? "ایمیل الزامی است" : ""}
                    className={`${styles.email_input} ${errors.email ? styles.error_input : ""}`}
                />

                <label htmlFor="job">وضعیت شغلی (اختیاری)</label>
                <input 
                    type="text"
                    name="job"
                    id="job"
                    value={formData.job}
                    onChange={handleChange}
                    className={styles.job_input}
                />

                <label htmlFor="password">رمز عبور</label>
                <input
                    type="password"
                    name="password"
                    id="password"
                    className={`${styles.password_input} ${errors.password ? styles.error_input : ""}`}
                    value={formData.password}
                    onChange={handleChange}
                />

                <label htmlFor="password_con">تکرار رمز عبور</label>
                <input
                    type="password"
                    name="password_con"
                    id="password_con"
                    value={formData.password_con}
                    onChange={handleChange}
                    placeholder={errors.passwordMatch ? "رمز ها یکسان نیستند" : ""}
                    className={errors.passwordMatch ? styles.error_input : ""}
                />

                <input type="submit" value="ثبت‌نام" id={styles.submit_btn}/>
            </form>
            <Footer/>
        </>
    )
}