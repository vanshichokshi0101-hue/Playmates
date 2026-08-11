"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send } from "lucide-react";
import { SPORTS } from "@/lib/data";
import { useApp } from "@/lib/store";

export default function ChatModal({ peer, onClose }) {
  const { threads, sendMessage, currentUser } = useApp();
  const [text, setText] = useState("");
  const scrollRef = useRef(null);

  if (!peer) return null;

  const peerName = peer.name || "Player";
  const peerAvatar = peer.avatar || peerName.slice(0, 2).toUpperCase();

  const thread = threads.find(
    (t) =>
      t.playerName &&
      (t.playerName.toLowerCase() === peerName.toLowerCase() ||
        t.playerName.toLowerCase().includes(peerName.toLowerCase()))
  );
  const messages = thread?.messages ?? [];
  const sport = SPORTS.find((s) => s.id === peer.sport) || SPORTS[0];

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages.length]);

  const handleSend = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    sendMessage(peer, trimmed);
    setText("");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/40 backdrop-blur-sm px-0 sm:px-4">
      <div className="bg-card w-full sm:max-w-md sm:rounded-2xl rounded-t-2xl border border-border shadow-xl flex flex-col h-[70vh] sm:h-[32rem]">
        {/* Header */}
        <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
          <div className="w-10 h-10 rounded-full bg-emerald-600/10 text-emerald-600 font-bold text-sm border border-emerald-600/20 flex items-center justify-center shrink-0">
            {peerAvatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-foreground text-sm truncate">
              {peerName}
            </p>
            <p className="text-xs text-muted-foreground">
              {sport?.icon || "⚽"} {sport?.label || "Sports"} player
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
            aria-label="Close chat"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Messages */}
        <div
          ref={scrollRef}
          className="flex-1 overflow-y-auto px-4 py-4 space-y-3"
        >
          {messages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-3">
                <Send className="w-5 h-5 text-muted-foreground" />
              </div>
              <p className="text-sm font-medium text-foreground">
                Start the conversation
              </p>
              <p className="text-xs text-muted-foreground mt-1 max-w-[15rem]">
                Say hi to {peerName.split(" ")[0]} and plan a {sport?.label || "sports"}{" "}
                game together.
              </p>
            </div>
          ) : (
            messages.map((m, i) => {
              const isMe =
                m.from === "me" ||
                (m.sender && currentUser && (
                  m.sender.toLowerCase() === currentUser.email?.toLowerCase() ||
                  m.sender.toLowerCase() === currentUser.username?.toLowerCase() ||
                  m.sender.toLowerCase() === currentUser.name?.toLowerCase()
                ));

              return (
                <div
                  key={i}
                  className={`flex ${isMe ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[75%] rounded-2xl px-3.5 py-2 ${
                      isMe
                        ? "bg-emerald-600 text-white rounded-br-sm shadow-2xs"
                        : "bg-secondary text-foreground rounded-bl-sm"
                    }`}
                  >
                    <p className="text-sm leading-relaxed">{m.text}</p>
                    <p
                      className={`text-[10px] mt-0.5 ${
                        isMe ? "text-emerald-100" : "text-muted-foreground"
                      }`}
                    >
                      {m.time}
                    </p>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Input */}
        <div className="border-t border-border p-3 flex items-center gap-2">
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={(e) => {
              if (
                e.key === "Enter" &&
                !e.nativeEvent.isComposing &&
                e.keyCode !== 229
              ) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder="Type a message..."
            className="flex-1 px-3 py-2.5 rounded-xl border border-input bg-background text-sm text-foreground placeholder:text-muted-foreground outline-none focus:border-emerald-600 transition-colors"
          />

          <button
            onClick={handleSend}
            disabled={!text.trim()}
            aria-label="Send message"
            className="p-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed shadow-xs"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
