"use client";
import Chat from "@/components/chat";
import { v4 as uuidv4 } from "uuid";
import { useEffect, useState } from "react";

export default function Contact() {
  const [input, setInput] = useState("");
  const [chat, setChat] = useState<any>([]);
  const [loading, setLoading] = useState(false);
  const [model, setModel] = useState("openai");

  useEffect(() => {
    const storedChat = localStorage.getItem("chat");
    if (storedChat) {
      setChat(JSON.parse(storedChat));
    }
  }, []);
  useEffect(() => {
    setModel(localStorage.getItem("modelType") || "openai");
  }, []);

  const handleChat = async (e: any) => {
    e.preventDefault();
    if (!input.trim()) return;
    setLoading(true);

    // Add user message
    setChat((prevChat: any) => [
      ...prevChat,
      {
        id: uuidv4(),
        text: input,
        sender: "me",
        date: new Date().toISOString(),
      },
    ]);

    const response = await fetch("http://localhost:8000/api/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: input, model: model }),
    });
    const data = await response.json();
    let botReply = "";
    if (model === "gemini") {
      botReply =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Sorry, I didn't understand that.";
    } else {
      botReply =
        data?.choices?.[0]?.message?.content ||
        "Sorry, I didn't understand that.";
    }

    setInput("");
    setLoading(false);

    // Add bot reply
    setChat((prevChat: any) => [
      ...prevChat,
      {
        id: uuidv4(),
        text: botReply,
        sender: "bot",
        date: new Date().toISOString(),
      },
    ]);

    if (chat.length === 0) {
      localStorage.setItem("modelType", model);
    }

    localStorage.setItem(
      "chat",
      JSON.stringify([
        ...chat,
        {
          id: uuidv4(),
          text: input,
          sender: "me",
          date: new Date().toISOString(),
        },
        {
          id: uuidv4(),
          text: botReply,
          sender: "bot",
          date: new Date().toISOString(),
        },
      ]),
    );
  };

  return (
    <div className="flex flex-col h-screen">
      <div className="flex-1 overflow-auto">
        <Chat chat={chat} />
      </div>
      <div className="flex justify-center">
        <form
          className="sticky bottom-0 bg-white p-4 flex gap-2 border-t w-1/2"
          onSubmit={handleChat}
        >
          <select
            className="border rounded px-3 py-2 focus:outline-none focus:ring text-black  disabled:bg-red-200"
            onChange={(e) => setModel(e.target.value)}
            value={model}
            disabled={chat.length !== 0}
          >
            <option value="openai">Openai</option>
            <option value="grok">Grok</option>
            <option value="gemini">Gemini</option>
          </select>
          <input
            type="text"
            className="border rounded px-3 py-2 focus:outline-none focus:ring text-black placeholder-red-950"
            placeholder="Type your message..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button
            type="submit"
            className={`bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 ${
              loading ? "opacity-50 cursor-not-allowed" : ""
            }`}
            disabled={loading}
          >
            {loading ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
}
