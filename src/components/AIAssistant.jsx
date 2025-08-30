import React, { useState } from 'react'
import { Send, Bot, User, Lightbulb, TrendingUp, Target, Zap } from 'lucide-react'

const AIAssistant = () => {
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: "Hello! I'm your AI-powered social curation assistant. I can help you analyze trends, generate content ideas, optimize posting times, and provide insights about your audience. How can I assist you today?",
      timestamp: new Date().toLocaleTimeString()
    }
  ])
  const [inputValue, setInputValue] = useState('')
  const [isTyping, setIsTyping] = useState(false)

  const suggestions = [
    {
      icon: TrendingUp,
      title: "Analyze Trends",
      description: "Get insights on trending topics in your niche",
      query: "What are the current trending topics in technology?"
    },
    {
      icon: Lightbulb,
      title: "Content Ideas",
      description: "Generate engaging content ideas for your audience",
      query: "Suggest content ideas for my tech-focused audience"
    },
    {
      icon: Target,
      title: "Audience Insights",
      description: "Learn more about your audience preferences",
      query: "Analyze my audience engagement patterns"
    },
    {
      icon: Zap,
      title: "Optimize Performance",
      description: "Get tips to improve your content performance",
      query: "How can I improve my content engagement rate?"
    }
  ]

  const handleSendMessage = async (message = inputValue) => {
    if (!message.trim()) return

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: message,
      timestamp: new Date().toLocaleTimeString()
    }

    setMessages(prev => [...prev, userMessage])
    setInputValue('')
    setIsTyping(true)

    // Simulate AI response
    setTimeout(() => {
      const botResponse = generateAIResponse(message)
      const botMessage = {
        id: Date.now() + 1,
        type: 'bot',
        content: botResponse,
        timestamp: new Date().toLocaleTimeString()
      }
      setMessages(prev => [...prev, botMessage])
      setIsTyping(false)
    }, 1500)
  }

  const generateAIResponse = (query) => {
    const responses = {
      "trends": "Based on current data analysis, the top trending topics in technology are:\n\n1. **AI & Machine Learning** - 45% growth in mentions\n2. **Quantum Computing** - 32% growth in discussions\n3. **Sustainable Tech** - 28% growth in engagement\n4. **Web3 & Blockchain** - 25% growth in community interest\n5. **Remote Work Tools** - 22% growth in adoption\n\nI recommend creating content around AI applications in everyday life, as it shows the highest engagement potential for your audience.",
      
      "content": "Here are personalized content ideas based on your audience analysis:\n\n🚀 **High-Engagement Topics:**\n• \"5 AI Tools That Will Transform Your Workflow in 2024\"\n• \"The Future of Remote Work: Predictions vs Reality\"\n• \"Quantum Computing Explained in Simple Terms\"\n\n📊 **Data-Driven Suggestions:**\n• Tutorial-style posts get 67% more engagement\n• Video content performs 3x better than text-only\n• Posts with questions increase comments by 89%\n\n🎯 **Optimal Posting Times:**\n• Tuesday-Thursday: 2-4 PM (highest engagement)\n• Friday: 12-2 PM (best for casual content)",
      
      "audience": "Your audience analysis reveals interesting insights:\n\n👥 **Demographics:**\n• 68% are professionals aged 25-40\n• 45% work in tech/startup environments\n• 32% are decision-makers in their organizations\n\n💡 **Engagement Patterns:**\n• Most active during weekday lunch hours\n• Prefer visual content with actionable insights\n• Highly engage with industry predictions and tutorials\n\n📈 **Content Preferences:**\n• Technical explanations simplified (78% engagement)\n• Case studies and real-world applications (82% engagement)\n• Future trend predictions (74% engagement)",
      
      "performance": "Here's how to boost your content performance:\n\n📊 **Current Performance Analysis:**\n• Your engagement rate (8.7%) is above industry average (6.2%)\n• Video content gets 3x more engagement than images\n• Posts with 3-5 hashtags perform best\n\n🎯 **Optimization Recommendations:**\n1. **Post Timing**: Shift 30% of posts to Tuesday-Thursday 2-4 PM\n2. **Content Mix**: Increase video content to 40% of total posts\n3. **Engagement**: Ask questions in first 2 lines to boost comments\n4. **Hashtags**: Use trending tech hashtags + niche-specific tags\n\n📈 **Expected Results:**\n• 15-25% increase in engagement rate\n• 20-30% growth in reach\n• 10-15% boost in follower growth"
    }

    const lowerQuery = query.toLowerCase()
    
    if (lowerQuery.includes('trend')) return responses.trends
    if (lowerQuery.includes('content') || lowerQuery.includes('idea')) return responses.content
    if (lowerQuery.includes('audience')) return responses.audience
    if (lowerQuery.includes('performance') || lowerQuery.includes('improve') || lowerQuery.includes('engagement')) return responses.performance
    
    return "I understand you're looking for insights about social media curation. I can help you with trend analysis, content strategy, audience insights, and performance optimization. Could you be more specific about what you'd like to explore?"
  }

  const handleSuggestionClick = (suggestion) => {
    handleSendMessage(suggestion.query)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-white mb-2 flex items-center">
            <Bot className="w-8 h-8 mr-3 text-blue-400" />
            AI Assistant
          </h1>
          <p className="text-blue-200">Get intelligent insights and recommendations for your social media strategy</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Chat Interface */}
          <div className="lg:col-span-3">
            <div className="glass-card h-96 flex flex-col">
              {/* Messages */}
              <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex items-start space-x-3 ${
                      message.type === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      message.type === 'bot' 
                        ? 'bg-blue-500' 
                        : 'bg-purple-500'
                    }`}>
                      {message.type === 'bot' ? (
                        <Bot className="w-4 h-4 text-white" />
                      ) : (
                        <User className="w-4 h-4 text-white" />
                      )}
                    </div>
                    <div className={`flex-1 max-w-xs lg:max-w-md ${
                      message.type === 'user' ? 'text-right' : ''
                    }`}>
                      <div className={`p-3 rounded-lg ${
                        message.type === 'bot'
                          ? 'bg-white/10 text-white'
                          : 'bg-blue-500 text-white'
                      }`}>
                        <div className="whitespace-pre-line text-sm">{message.content}</div>
                      </div>
                      <p className="text-xs text-blue-200 mt-1">{message.timestamp}</p>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="flex items-start space-x-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center">
                      <Bot className="w-4 h-4 text-white" />
                    </div>
                    <div className="bg-white/10 p-3 rounded-lg">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="border-t border-white/10 p-4">
                <div className="flex space-x-3">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask me anything about your social media strategy..."
                    className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder-blue-200 focus:outline-none focus:border-blue-400"
                  />
                  <button
                    onClick={() => handleSendMessage()}
                    disabled={!inputValue.trim() || isTyping}
                    className="bg-blue-500 hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white">Quick Actions</h3>
            {suggestions.map((suggestion, index) => {
              const Icon = suggestion.icon
              return (
                <button
                  key={index}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className="w-full glass-card p-4 text-left hover:scale-105 transition-transform"
                >
                  <div className="flex items-start space-x-3">
                    <div className="p-2 bg-blue-500/20 rounded-lg">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-white font-medium text-sm">{suggestion.title}</h4>
                      <p className="text-blue-200 text-xs mt-1">{suggestion.description}</p>
                    </div>
                  </div>
                </button>
              )
            })}

            {/* AI Insights */}
            <div className="glass-card p-4 mt-6">
              <h4 className="text-white font-semibold mb-3">AI Insights</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-blue-200">Content Score</span>
                  <span className="text-green-400 font-semibold">92/100</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-200">Trend Alignment</span>
                  <span className="text-yellow-400 font-semibold">High</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-blue-200">Audience Match</span>
                  <span className="text-green-400 font-semibold">87%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AIAssistant