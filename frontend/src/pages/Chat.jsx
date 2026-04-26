import React, { useEffect, useRef, useState } from 'react'
import { URL } from './constants'
import '../App.css'
import RecentSearch from '../components/RecentSearch'
import QuestionAnswer from '../components/QuestionAnswer'
import DashboardHeader from "../components/DashboardHeader"
import { isLoggedIn } from "../utils/auth"
import { useNavigate } from "react-router-dom"
import { socket } from "../socket"

const Chat = () => {

  const navigate = useNavigate()

  useEffect(() => {
    if (!isLoggedIn()) {
      navigate("/")
    }
  }, [navigate])

  const userEmail = localStorage.getItem("userEmail");

  const [question, setQuestion] = useState('')
  const [result, setResult] = useState([])
  const [recentHistory, setRecentHistory] = useState(
    JSON.parse(localStorage.getItem(`history_${userEmail}`)) || []
  )
  const [selectHistory, setSelectHistory] = useState('')
  const scrollToAns = useRef(null)
  const [loader, setLoader] = useState(false)
  const [darkMode, setDarkMode] = useState('dark')


  /* SOCKET RECEIVE */
  useEffect(() => {
    socket.on("receive_message", (data) => {
      setResult(prev => [
        ...prev,
        { type: "q", text: data.question },
        { type: "a", text: data.answer }
      ]);
    });

    return () => socket.off("receive_message");
  }, [])


  useEffect(() => {
    if (darkMode === 'dark') {
      document.documentElement.classList.add('dark')
    } else {
      document.documentElement.classList.remove('dark')
    }
  }, [darkMode])


  const askQuestion = async () => {

    if (!question && !selectHistory) return

    const payloadText = question || selectHistory

    /* SAVE HISTORY (NO DUPLICATE) */
    if (question) {
      let history =
        JSON.parse(localStorage.getItem(`history_${userEmail}`)) || []

      history = [question, ...history.filter(q => q !== question)]

      localStorage.setItem(
        `history_${userEmail}`,
        JSON.stringify(history)
      )

      setRecentHistory(history)
    }

    const payload = {
      contents: [{
        parts: [{ text: payloadText }]
      }]
    }

    try {
      setLoader(true)

      let response = await fetch(URL, {
        method: 'POST',
        body: JSON.stringify(payload)
      })

      response = await response.json()

      let dataString =
        response?.candidates?.[0]?.content?.parts?.[0]?.text || '';

      dataString = dataString
        .split('* ')
        .map(item => item.trim())

      /* SEND USING SOCKET ONLY (NO LOCAL SETRESULT) */
      socket.emit("send_message", {
        question: payloadText,
        answer: dataString
      })

      setQuestion('')
      setSelectHistory('')

      setTimeout(() => {
        if (scrollToAns.current) {
          scrollToAns.current.scrollTop =
            scrollToAns.current.scrollHeight
        }
      }, 100)

    } catch (err) {
      console.log(err)
    } finally {
      setLoader(false)
    }
  }

  const isEnter = (event) => {
    if (event.key === 'Enter') {
      askQuestion()
    }
  }

  useEffect(() => {
    if (selectHistory) {
      askQuestion()
    }
  }, [selectHistory])

  return (
    <>
      <DashboardHeader />

      <div className={darkMode === 'dark' ? 'dark' : 'light'}>

        <div className="grid grid-cols-5 h-screen">

          <select
            onChange={(e) => setDarkMode(e.target.value)}
            className="fixed text-white bottom-5 left-5 z-50 bg-zinc-800 p-2 rounded"
          >
            <option value="dark">Dark</option>
            <option value="light">Light</option>
          </select>

          <RecentSearch
            recentHistory={recentHistory}
            setRecentHistory={setRecentHistory}
            setSelectHistory={setSelectHistory}
          />

          <div className="col-span-4 flex flex-col h-screen overflow-hidden">

            <div className="p-6 pb-2">
              <h1 className="text-4xl bg-clip-text text-transparent bg-gradient-to-r from-pink-700 to-violet-700">
                Hello User, Ask me Anything
              </h1>
            </div>

            {loader && (
              <div className="px-6 text-white">
                Loading...
              </div>
            )}

            <ul
              ref={scrollToAns}
              className="flex-1 overflow-y-auto space-y-4 px-6 py-4"
            >
              {result.map((item, index) => (
                <QuestionAnswer
                  key={index}
                  item={item}
                  index={index}
                />
              ))}
            </ul>

            <div className="sticky bottom-20 bg-white dark:bg-zinc-900 p-4 border-t border-zinc-200 dark:border-zinc-800">

              <div className="
                dark:bg-zinc-800
                bg-red-100
                max-w-3xl
                mx-auto
                p-2
                rounded-3xl
                border border-zinc-700
                flex
                items-center
                h-16
              ">

                <input
                  type="text"
                  value={question}
                  onKeyDown={isEnter}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="w-full h-full p-3 outline-none bg-transparent dark:text-white"
                  placeholder="Ask me anything"
                />

                <button
                  onClick={askQuestion}
                  className="px-6 font-semibold text-purple-600 dark:text-pink-400"
                >
                  Ask
                </button>

              </div>
            </div>

          </div>

        </div>

      </div>
    </>
  )
}

export default Chat