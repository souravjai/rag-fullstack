import { useRef, useState } from "react";
import UploadPrompt from "./components/UploadPrompt";
import DocumentSidebar from "./components/DocumentSidebar";
import ChatPanel from "./components/ChatPanel";
import { useUploadDocuments } from "./hooks/useUploadDocuments";
import { useChatMessages } from "./hooks/useChatMessages";
import styles from "./Workspace.module.css";

export default function Workspace() {
  const inputRef = useRef<HTMLInputElement>(null);

  const { messages, sendMessage, addSystemMessage, isPending } =
    useChatMessages();
  const { docs, uploadPending, uploadDocuments } = useUploadDocuments(
    (files) => {
      const fileNames = Array.from(files)
        .map((file) => file.name)
        .join(", ");

      addSystemMessage(`Uploaded document: ${fileNames}`);
    },
  );
  const [question, setQuestion] = useState("");

  const send = () => {
    if (!question.trim()) return;

    sendMessage(question);
    setQuestion("");
  };

  if (docs.length === 0) {
    return <UploadPrompt inputRef={inputRef} onUpload={uploadDocuments} />;
  }

  return (
    <div className={styles.appShell}>
      <DocumentSidebar
        docs={docs}
        inputRef={inputRef}
        uploadPending={uploadPending}
        onUpload={uploadDocuments}
      />
      <ChatPanel
        messages={messages}
        question={question}
        setQuestion={setQuestion}
        onSend={send}
        isPending={isPending}
      />
    </div>
  );
}
