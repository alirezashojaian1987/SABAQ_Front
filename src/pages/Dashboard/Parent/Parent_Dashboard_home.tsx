import styles from "./Dashboard.module.scss";
import childrenIcon from "../../../assets/dashboard/children.png";
import transactionIcon from "../../../assets/dashboard/transaction.png";
import timeIcon from "../../../assets/dashboard/time.png";


export default function Parent_Dashboard_home() {
    return (
        <div className={styles.dashboard_home}>
            <section className={styles.stats_container}>
                <div className={styles.stat_card}>
                    <div className={styles.card_header}>
                        <img src={childrenIcon} alt="فرزندان" className={styles.children}/>
                        <div>
                            <h3 className={styles.header_style}>فرزندان من:</h3>
                            <span className={styles.header_desc}>3</span> {/*mock datas, will be removed later*/}
                        </div>
                    </div>
                </div>

                <div className={styles.stat_card}>
                    <div className={styles.card_header}>
                        <img src={transactionIcon} alt="تراکنش" className={styles.transaction}/>
                        <div>
                            <h3 className={styles.header_style}>سوابق مالی:</h3>
                            <span className={styles.header_desc}>0</span> {/*mock datas, will be removed later*/}
                        </div>
                    </div>
                </div>

                <div className={styles.stat_card}>
                    <div className={styles.card_header}>
                        <img src={timeIcon} alt="آخرین بازدید" className={styles.last_login}/>
                        <div>
                            <h3 className={styles.header_style}>آخرین ورود:</h3>
                            <span className={styles.header_desc}>1405/01/01</span> {/*mock datas, will be removed later*/}
                        </div>
                    </div>
                </div>
            </section>

            <section className={styles.transactions_section}>
                <h2>سوابق مالی</h2>
                <table>
                    <thead>
                    <tr>
                        <th>شناسه</th>
                        <th>شماره پرداخت‌ها</th>
                        <th>تاریخ</th>
                        <th>مبلغ</th>
                        <th>وضعیت</th>
                    </tr>
                    </thead>

                    <tbody>
                    <tr>
                        {/*Mock datas, will be removed later*/}
                        <td>1</td>
                        <td>12345</td>
                        <td>1400/01/01</td>
                        <td>24000</td>
                        <td>
                            <span className={styles.pending}>در حال تأیید</span>
                        </td>
                    </tr>
                    </tbody>
                </table>
            </section>
        </div>
    )
}