import React, {
  useCallback,
  useEffect,
  useRef,
} from "react"
import FocusTrap from "focus-trap-react"
import { AnimatePresence, motion } from "framer-motion"

import useWindowSize from "@/hooks/use-window-size"

import Leaflet from "./leaflet"
import { Button } from "./button"
import { CrossIcon } from "lucide-react"
import { Cross2Icon } from "@radix-ui/react-icons"

export interface IModalProps {
  title?: string
  description?: string
  className?: string | undefined
  children: React.ReactNode
  showModal: boolean
  setShowModal: (e: boolean) => void // Dispatch<SetStateAction<boolean>>
  enableExitOnClickBackdrop?: boolean
  enableExitOnKeyDown?: boolean
}

export default function Modal({
  title,
  description,
  children,
  showModal,
  setShowModal,
  enableExitOnClickBackdrop = false,
  enableExitOnKeyDown = false,
  className,
}: IModalProps) {
  const desktopModalRef = useRef(null)

  const onKeyDown = useCallback((e: KeyboardEvent) => {
    if (e.key === "Escape") {
      setShowModal(false)
    }
  }, [setShowModal])

  useEffect(() => {
    if (!enableExitOnKeyDown) return
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [enableExitOnKeyDown, onKeyDown])

  const { isMobile, isDesktop } = useWindowSize()

  const TitleC = useCallback(() => !!title && (
    <h2 className="font-bold text-xl">
      {title}
    </h2>
  ), [title])

  const DescC = useCallback(() => !!description && (
    <p className="mb-4 text-slate-500 text-sm">
      {description}
    </p>
  ), [description])

  const CloseBtnC = useCallback(() => (
    <div className="absolute right-2 top-2">
      <Button variant="ghost" size="sm" onClick={() => setShowModal(false)}>
        <Cross2Icon />
      </Button>
    </div>
  ), [setShowModal])

  return (
    <AnimatePresence>
      {showModal && (
        <>
          {isMobile && (
            <Leaflet setShow={setShowModal}>
              <div className={"w-full"}>
                {TitleC()}

                {DescC()}

                {children}
              </div>
            </Leaflet>
          )}

          {isDesktop && (
            <>
              <FocusTrap focusTrapOptions={{ initialFocus: false }}>
                <motion.div
                  ref={desktopModalRef}
                  key="desktop-modal"
                  className="fixed inset-0 z-40 hidden min-h-screen items-center justify-center md:flex"
                  initial={{ scale: 0.95 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0.95 }}
                  onMouseDown={(e) => {
                    if (enableExitOnClickBackdrop && desktopModalRef.current === e.target) {
                      setShowModal(false)
                    }
                  }}
                >
                  <div className={`w-full shadow-xl max-h-screen md:max-w-md md:rounded-2xl md:border p-6 md:border-gray-200 bg-white overflow-auto relative ${className}`}>
                    {CloseBtnC()}

                    {TitleC()}

                    {DescC()}

                    {children}
                  </div>
                </motion.div>
              </FocusTrap>
              <motion.div
                key="desktop-backdrop"
                className="fixed inset-0 z-30 bg-gray-100 bg-opacity-10 backdrop-blur"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => {
                  if (enableExitOnClickBackdrop) {
                    setShowModal(false)
                  }
                }}
              />
            </>
          )}
        </>
      )}
    </AnimatePresence>
  )
}
