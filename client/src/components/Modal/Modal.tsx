import { useEffect, useId } from "react"
import type React from "react"
import { IoClose } from "react-icons/io5"

interface ModalProps {
    title?: string
    onClose: () => void
    children?: React.ReactNode
}

const Modal = ({ title, onClose, children }: ModalProps) => {
    const titleId = useId()

    // Close on Escape and lock background scrolling while open
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape") onClose()
        }
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        window.addEventListener("keydown", handleKeyDown)
        return () => {
            document.body.style.overflow = previousOverflow
            window.removeEventListener("keydown", handleKeyDown)
        }
    }, [onClose])

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 px-4 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby={title ? titleId : undefined}
                className="relative w-full max-w-2xl max-h-[85vh] overflow-y-auto rounded-lg border border-arc-border bg-arc-bg p-8 shadow-arc"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    autoFocus
                    className="absolute right-4 top-4 text-2xl text-arc-muted transition hover:text-white"
                >
                    <IoClose />
                </button>
                {title && (
                    <h2 id={titleId} className="pr-10 text-2xl font-semibold tracking-wide text-white">
                        {title}
                    </h2>
                )}
                {children}
            </div>
        </div>
    )
}

export default Modal
