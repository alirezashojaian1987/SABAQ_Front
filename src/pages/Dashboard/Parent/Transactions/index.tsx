import { useState } from "react";
import styles from "./Transactions.module.scss";
import { IoChevronDown } from "react-icons/io5";

export default function Transactions(){
    const [isOpen,setIsOpen]=useState(true);
    const [statusFilter,set_statusFilter]=useState("all");

    //Mock data, will be replaced with a defined type for the api later.
    const transactions=[
        {
            id:1,
            transaction_num:"12345",
            date:"1400/01/01",
            amount:"24000",
            status:"pending",
        },

        {
            id:2,
            transaction_num:"12346",
            date:"1400/01/03",
            amount:"330000",
            status:"success",
        },

        {
            id:3,
            transaction_num:"12347",
            date:"1400/02/01",
            amount:"400000",
            status:"failed",
        },
    ];

    const filtered_transactions=statusFilter==="all" ? transactions : transactions.filter(tr=>tr.status===statusFilter);

    return(
        <div className={styles.transactions_section}>
            <div className={styles.Header}>
                <h2>فهرست سوابق مالی من</h2>
                <div className={styles.header_actions}>
                    <select
                        value={statusFilter}
                        onChange={(e)=>set_statusFilter(e.target.value)}
                        className={styles.filter_select}
                    >
                        <option value="all">همه</option>
                        <option value="pending">در حال تأیید</option>
                        <option value="success">موفق</option>
                        <option value="failed">ناموفق</option>
                    </select>

                    <button
                        className={styles.toggle_btn}
                        onClick={()=>setIsOpen(!isOpen)}
                    >
                        <IoChevronDown className={isOpen? styles.rotate:""}/>
                    </button>
                </div>
            </div>

            <div
                className={`${styles.table_wrapper} ${isOpen ? styles.open : styles.closed}`}
            >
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
                        {filtered_transactions.map(Tr=>(
                            <tr key={Tr.id}>
                                <td>{Tr.id}</td>
                                <td>{Tr.transaction_num}</td>
                                <td>{Tr.date}</td>
                                <td>{Tr.amount}</td>

                                <td>
                                    <span
                                        className={Tr.status==="pending" ? styles.pending : Tr.status==="success" ? styles.success : styles.failed}
                                    >
                                        {Tr.status==="pending" ? "در حال تأیید" : Tr.status==="success" ? "موفق" : "ناموفق"}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    )
}