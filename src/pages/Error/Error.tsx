import { Link } from "react-router-dom";
import { useRouteError,isRouteErrorResponse } from "react-router-dom";
import type { ErrorResponse } from "react-router-dom";
import styles from "./Error.module.scss";

export default function Error(){
    const error=useRouteError() as ErrorResponse;
    return(
        <div className={styles.error_page}>
            <div className={styles.error_content}>
                <h1>خطا!</h1>
                {error.status?<span>{error.status}</span>:null}
                <p>
                    {isRouteErrorResponse(error)?"صفحه ای که جست و جو کرده اید وجود ندارد":"مشکلی پیش آمده است"}
                </p>
                <Link className={styles.home_btn} to="/">بازگشت به خانه</Link>
            </div>
        </div>
    )
}