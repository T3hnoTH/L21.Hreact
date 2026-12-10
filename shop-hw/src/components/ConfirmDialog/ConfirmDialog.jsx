import styles from './ConfirmDialog.module.css'

function ConfirmDialog({ title, text, onConfirm, onCancel }) {
  return (
    <div className={styles.backdrop} onClick={onCancel} role="dialog" aria-modal="true">
      <div className={styles.dialog} onClick={(event) => event.stopPropagation()}>
        <h3 className={styles.title}>{title}</h3>
        {text && <p className={styles.text}>{text}</p>}
        <div className={styles.actions}>
          <button type="button" className={styles.cancelBtn} onClick={onCancel}>
            Скасувати
          </button>
          <button type="button" className={styles.confirmBtn} onClick={onConfirm}>
            Так, очистити
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDialog
