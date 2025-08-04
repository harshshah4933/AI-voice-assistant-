import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, User, Bot, Clock } from 'lucide-react'

const ConversationHistory = ({ conversations }) => {
  const formatTime = (timestamp) => {
    return new Date(timestamp).toLocaleTimeString([], { 
      hour: '2-digit', 
      minute: '2-digit' 
    })
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="glass-effect rounded-2xl p-6"
    >
      <div className="flex items-center space-x-2 mb-4">
        <MessageCircle className="w-5 h-5 text-primary-400" />
        <h3 className="text-lg font-semibold text-white">Conversation History</h3>
      </div>
      
      <div className="space-y-4 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {conversations.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-8 text-gray-400"
            >
              <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">No conversations yet</p>
              <p className="text-xs mt-1">Start talking to see your history here</p>
            </motion.div>
          ) : (
            conversations.map((conversation, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`flex space-x-3 ${
                  conversation.type === 'user' ? 'justify-end' : 'justify-start'
                }`}
              >
                {conversation.type === 'assistant' && (
                  <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                )}
                
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${
                    conversation.type === 'user'
                      ? 'bg-primary-500 text-white'
                      : 'bg-white/10 text-white'
                  }`}
                >
                  <p className="text-sm">{conversation.content}</p>
                  <div className="flex items-center space-x-1 mt-1">
                    <Clock className="w-3 h-3 opacity-50" />
                    <span className="text-xs opacity-50">
                      {formatTime(conversation.timestamp)}
                    </span>
                  </div>
                </div>
                
                {conversation.type === 'user' && (
                  <div className="w-8 h-8 bg-gray-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <User className="w-4 h-4 text-white" />
                  </div>
                )}
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>
      
      {conversations.length > 0 && (
        <div className="mt-4 pt-4 border-t border-white/10">
          <p className="text-xs text-gray-400 text-center">
            {conversations.length} conversation{conversations.length !== 1 ? 's' : ''}
          </p>
        </div>
      )}
    </motion.div>
  )
}

export default ConversationHistory 