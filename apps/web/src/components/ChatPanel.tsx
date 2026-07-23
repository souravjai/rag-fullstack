import { useEffect, useRef } from "react";
import type { Dispatch, SetStateAction } from "react";
import type { Msg } from "../types";
import rag from "../asset/rag.png";
import styles from "./ChatPanel.module.css";

type ChatPanelProps = {
  messages: Msg[];
  question: string;
  setQuestion: Dispatch<SetStateAction<string>>;
  onSend: () => void;
  isPending: boolean;
};

export default function ChatPanel({
  messages,
  question,
  setQuestion,
  onSend,
  isPending,
}: ChatPanelProps) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [messages, isPending]);

  return (
    <main className={styles.chatPanel}>
      <header className={styles.chatHeader}>
        <h1 style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
          <img src={rag} width={30} height={30} />
          RAG Assistant
        </h1>
      </header>

      <section className={styles.chatSection}>
        {messages.length === 0 && (
          <div className={styles.mutedText}>
            Ask questions about your uploaded documents.
          </div>
        )}

        {messages.map((message, index) => {
          const renderContent = () => {
            if (message.role !== "system") return message.content;

            const match = message.content.match(/^(.*?:)\s*(.+)$/);
            if (!match) return message.content;

            return (
              <>
                <span>{match[1]}</span>{" "}
                <strong className={styles.filename}>{match[2]}</strong>
              </>
            );
          };

          return (
            <div
              key={index}
              className={`${styles.messageRow} ${
                message.role === "user"
                  ? styles.user
                  : message.role === "system"
                    ? styles.system
                    : ""
              }`}
            >
              <div
                className={`${styles.messageBubble} ${
                  message.role === "user"
                    ? styles.userBubble
                    : message.role === "system"
                      ? styles.systemBubble
                      : styles.assistantBubble
                }`}
              >
                {renderContent()}
              </div>
            </div>
          );
        })}

        {isPending && <div className={styles.mutedText}>Thinking...</div>}
        <div ref={endRef} />
      </section>

      <footer className={styles.chatFooter}>
        <div className={styles.chatInputRow}>
          <input
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && onSend()}
            placeholder="Ask anything..."
            className={styles.chatInput}
          />
          <button
            onClick={onSend}
            disabled={isPending}
            className={styles.button}
          >
            Send
          </button>
        </div>
      </footer>
    </main>
  );
}
