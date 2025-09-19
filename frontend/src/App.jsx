import { useState } from 'react';
import { startSpeechRecognition, speakWithBrowserTTS } from './utils/functions'
import { Mic } from 'lucide-react';
import { fetchGeminiResponse } from './utils/api-call';

function App() {
  const [chatHistory, setChatHistory] = useState([]);

  const [isActive, setIsActive] = useState(false)
  const [status, setStatus] = useState('Tap to talk');

  const handleSpeechRecognition = () => {
    if (isActive) return;

    setIsActive(true);
    setStatus('Listening...');

    startSpeechRecognition(async (text) => {

      const updatedHistory = [
        ...chatHistory,
        { role: "user", parts: [{ text }] },
      ];

      setStatus(text);
      const geminiResponse = await fetchGeminiResponse(updatedHistory)
      const modelReply = geminiResponse.candidates[0].content.parts[0].text

      setChatHistory([
        ...updatedHistory,
        { role: "model", parts: [{ text: modelReply }] },
      ]);

      speakWithBrowserTTS(modelReply)
      setIsActive(false)
    });
  }

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-6">
      <div className="text-center">
        <button
          onClick={handleSpeechRecognition}
          disabled={isActive}
          className={`mx-auto w-24 h-24 rounded-full flex items-center justify-center text-white text-2xl transition-all duration-200 cursor-pointer ${isActive
            ? 'bg-red-500 animate-pulse'
            : 'bg-blue-500 hover:bg-blue-600 active:scale-95'
            }`}
        >
          <Mic />
        </button>

        <p className="mt-4 text-white text-lg">{status}</p>
      </div>
    </div>
  )
}

export default App
