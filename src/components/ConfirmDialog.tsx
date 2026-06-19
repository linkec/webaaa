import { Modal } from './ui/Modal'
import { Button } from './ui/Button'

interface Props {
  open: boolean
  title: string
  message: string
  confirming?: boolean
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirming = false,
  onCancel,
  onConfirm,
}: Props) {
  return (
    <Modal open={open} title={title} onClose={onCancel}>
      <p className="text-sm text-slate-600">{message}</p>
      <div className="mt-6 flex justify-end gap-3">
        <Button variant="secondary" onClick={onCancel}>
          取消
        </Button>
        <Button variant="danger" loading={confirming} onClick={onConfirm}>
          确认删除
        </Button>
      </div>
    </Modal>
  )
}
