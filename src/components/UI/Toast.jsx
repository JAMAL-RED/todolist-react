import"./Toast.css"
import "./Toast.css"

export function Toast({ toast}){
    return (
        <div className="toast-wrap">
            {toast.map((t) =>(
                <div key={t.id} className={`toast toast-${t.type}`}>
                    {t.msg}
                </div>
            ))}
            </div>
    )
}