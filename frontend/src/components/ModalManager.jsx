import React from 'react'
import { AnimatePresence } from 'framer-motion'
import AlarmModal from './modals/AlarmModal'
import NotesModal from './modals/NotesModal'
import TimerModal from './modals/TimerModal'

const ModalManager = ({ activeModal, onCloseModal }) => {
  return (
    <AnimatePresence>
      {activeModal && (
        <>
          {activeModal.id === 'alarms' && (
            <AlarmModal isOpen={true} onClose={onCloseModal} />
          )}
          {activeModal.id === 'notes' && (
            <NotesModal isOpen={true} onClose={onCloseModal} />
          )}
          {activeModal.id === 'timers' && (
            <TimerModal isOpen={true} onClose={onCloseModal} />
          )}
          {/* Add more modals here as needed */}
        </>
      )}
    </AnimatePresence>
  )
}

export default ModalManager 