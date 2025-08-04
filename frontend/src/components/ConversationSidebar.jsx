import React from 'react'
import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

const ConversationSidebar = ({ conversations, formatTime, setConversations }) => {
  return (
    <div className="w-80 bg-dark-800/50 backdrop-blur-sm border-r border-gray-700 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white flex items-center">
          <MessageCircle className="w-5 h-5 text-primary-400 mr-2" />
          Conversation History
        </h3>
        <button 
          onClick={() => setConversations([])}
          className="text-xs text-gray-400 hover:text-white bg-gray-700 px-2 py-1 rounded"
        >
          Clear All
        </button>
      </div>
      
      <div className="space-y-3 h-[calc(100vh-140px)] overflow-y-auto">
        {conversations.length === 0 ? (
          <div className="text-center py-8">
            <MessageCircle className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">No conversations yet</p>
            <p className="text-gray-500 text-xs">Start talking to see your history!</p>
          </div>
        ) : (
          conversations.map((conversation, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`flex ${conversation.type === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-[280px] px-3 py-2 rounded-lg text-sm ${
                conversation.type === 'user' 
                  ? 'bg-primary-500 text-white' 
                  : 'bg-gray-700 text-white'
              }`}>
                <p className="text-xs">{conversation.content}</p>
                <p className="text-xs opacity-70 mt-1">{formatTime(conversation.timestamp)}</p>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  )
}

export default ConversationSidebar 