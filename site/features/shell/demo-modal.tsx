interface DemoModalProps {
  readonly isEn: boolean;
  readonly open: boolean;
  readonly onClose: () => void;
  readonly onConfirm: () => void;
}

export function DemoModal({ isEn, open, onClose, onConfirm }: DemoModalProps) {
  return (
    <div id="modal-root" className={open ? "show" : ""}>
      {open && (
        <>
          <div className="modal-mask" onClick={onClose}></div>
          <div className="modal-box">
            <h4>{isEn ? "Delete this project?" : "确认删除这个项目?"}</h4>
            <p>
              {isEn
                ? "This cannot be undone. 12 related files will be removed permanently."
                : "删除后无法恢复，相关的 12 个文件会一并清除，请谨慎操作。"}
            </p>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={onClose}>
                {isEn ? "Cancel" : "取消"}
              </button>
              <button className="btn btn-danger" onClick={onConfirm}>
                {isEn ? "Delete" : "确认删除"}
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
