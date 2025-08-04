import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { X, FileText, Plus, Trash2, Mic, MicOff, Save } from 'lucide-react'

const NotesModal = ({ isOpen, onClose }) => {
  const [notes, setNotes] = useState([
    { id: 1, title: 'Shopping List', content: 'Milk, Bread, Eggs, Butter', type: 'text', timestamp: new Date('2024-01-15') },
    { id: 2, title: 'Meeting Notes', content: 'Discuss project timeline and budget allocation', type: 'voice', timestamp: new Date('2024-01-14') }
  ])
  const [newNote, setNewNote] = useState({ title: '', content: '', type: 'text' })
  const [isRecording, setIsRecording] = useState(false)
  const [isListening, setIsListening] = useState(false)

  const addNote = () => {
    if (newNote.title.trim() && newNote.content.trim()) {
      setNotes([...notes, { ...newNote, id: Date.now(), timestamp: new Date() }])
      setNewNote({ title: '', content: '', type: 'text' })
    }
  }

  const deleteNote = (id) => {
    setNotes(notes.filter(note => note.id !== id))
  }

  const startVoiceRecording = () => {
    setIsRecording(true)
    setIsListening(true)
    // Simulate voice recording
    setTimeout(() => {
      setIsListening(false)
      setNewNote(prev => ({ ...prev, content: 'Voice note recorded at ' + new Date().toLocaleTimeString() }))
    }, 3000)
  }

  const stopVoiceRecording = () => {
    setIsRecording(false)
    setIsListening(false)
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (!isOpen) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass-effect rounded-3xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-blue-500/20 rounded-xl flex items-center justify-center">
              <FileText className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Notes</h2>
              <p className="text-sm text-gray-300">Manage your notes and voice recordings</p>
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-white/10 transition-colors"
          >
            <X className="w-5 h-5 text-white" />
          </motion.button>
        </div>

        {/* Add New Note */}
        <div className="bg-white/5 rounded-xl p-4 mb-6">
          <h3 className="text-white font-medium mb-3 flex items-center">
            <Plus className="w-4 h-4 mr-2" />
            Add New Note
          </h3>
          
          <div className="space-y-3">
            <input
              type="text"
              placeholder="Note title"
              value={newNote.title}
              onChange={(e) => setNewNote({ ...newNote, title: e.target.value })}
              className="w-full bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            
            <div className="flex space-x-2">
              <textarea
                placeholder="Note content..."
                value={newNote.content}
                onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
                className="flex-1 bg-white/10 border border-white/20 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows={3}
              />
              
              <div className="flex flex-col space-y-2">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={isRecording ? stopVoiceRecording : startVoiceRecording}
                  className={`p-3 rounded-lg transition-colors ${
                    isRecording 
                      ? 'bg-red-500 hover:bg-red-600' 
                      : 'bg-blue-500 hover:bg-blue-600'
                  }`}
                >
                  {isListening ? (
                    <motion.div
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 1, repeat: Infinity }}
                    >
                      <MicOff className="w-5 h-5 text-white" />
                    </motion.div>
                  ) : (
                    <Mic className="w-5 h-5 text-white" />
                  )}
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={addNote}
                  className="p-3 bg-green-500 hover:bg-green-600 rounded-lg transition-colors"
                >
                  <Save className="w-5 h-5 text-white" />
                </motion.button>
              </div>
            </div>
            
            {isListening && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center space-x-2 text-blue-400"
              >
                <motion.div
                  animate={{ scale: [1, 1.2, 1] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="w-2 h-2 bg-red-400 rounded-full"
                />
                <span className="text-sm">Recording...</span>
              </motion.div>
            )}
          </div>
        </div>

        {/* Existing Notes */}
        <div className="space-y-3">
          <h3 className="text-white font-medium">Your Notes</h3>
          <div className="grid gap-3">
            {notes.map(note => (
              <motion.div
                key={note.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 rounded-xl p-4"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <FileText className="w-4 h-4 text-gray-400" />
                      <h4 className="text-white font-medium">{note.title}</h4>
                      <span className={`text-xs px-2 py-1 rounded ${
                        note.type === 'voice' 
                          ? 'bg-blue-500/20 text-blue-400' 
                          : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {note.type}
                      </span>
                    </div>
                    <p className="text-gray-300 text-sm mb-2">{note.content}</p>
                    <p className="text-gray-500 text-xs">{formatDate(note.timestamp)}</p>
                  </div>
                  
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => deleteNote(note.id)}
                    className="p-1 text-red-400 hover:text-red-300 transition-colors ml-2"
                  >
                    <Trash2 className="w-4 h-4" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </div>
          
          {notes.length === 0 && (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400">No notes yet</p>
              <p className="text-gray-500 text-sm">Create your first note above</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

export default NotesModal 