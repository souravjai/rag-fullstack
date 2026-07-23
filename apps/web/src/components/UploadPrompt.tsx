import type { RefObject } from "react";
import styles from "./UploadPrompt.module.css";
import rag from "../asset/rag.png";

type UploadPromptProps = {
  inputRef: RefObject<HTMLInputElement | null>;
  onUpload: (files: FileList) => void;
};

export default function UploadPrompt({
  inputRef,
  onUpload,
}: UploadPromptProps) {
  return (
    <div className={styles.uploadPrompt}>
      <div className={styles.uploadCard}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "0.5rem",
          }}
        >
          <img src={rag} className={styles.uploadIcon} />
          <h1 className={styles.uploadTitle}>RAG Assistant</h1>
        </div>
        <p className={styles.uploadCopy}>
          Upload your first document to start chatting.
        </p>
        <input
          ref={inputRef}
          hidden
          type="file"
          accept=".pdf,.txt,.md"
          onChange={(e) => e.target.files && onUpload(e.target.files)}
        />
        <button
          onClick={() => inputRef.current?.click()}
          className={styles.button}
        >
          {"Upload Document"}
        </button>
      </div>
    </div>
  );
}
