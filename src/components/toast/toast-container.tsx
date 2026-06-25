import {useEffect, useState} from "react";
import styles from "./toast.module.scss"
import Toast from "./toast.tsx";
import {registerToast} from "./toast-comp.js";

export default function ToastContainer() {
    const [toasts, setToasts] = useState([]);

    useEffect(() => {
        registerToast((message, type) => {
            const id = Date.now();
            setToasts((prev) => [...prev, {id, message, type}]);
        });
    }, []);

    const removeToast = (id) =>
        setToasts((prev) => prev.filter((t) => t.id !== id));

    return (
        <div id={styles.tost} className="fixed top-6 right-6 flex flex-col gap-3 z-[9999]">
            {toasts.map((t) => (
                <Toast key={t.id} {...t} onClose={() => removeToast(t.id)}/>
            ))}
        </div>
    );
}

