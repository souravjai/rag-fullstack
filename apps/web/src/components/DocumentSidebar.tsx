import type { RefObject } from "react";
import type { Doc } from "../types";
import pdf from "../asset/pdf.png";
import styles from "./DocumentSidebar.module.css";

type DocumentSidebarProps = {
  docs: Doc[];
  inputRef: RefObject<HTMLInputElement | null>;
  uploadPending: boolean;
  onUpload: (files: FileList) => void;
};

export default function DocumentSidebar({
  docs,
  inputRef,
  uploadPending,
  onUpload,
}: DocumentSidebarProps) {
  return (
    <aside className={styles.sidebar}>
      <h2 className={styles.sectionTitle}>Documents ({docs.length})</h2>

      <input
        ref={inputRef}
        hidden
        type="file"
        multiple
        accept=".pdf,.txt,.md"
        onChange={(e) => e.target.files && onUpload(e.target.files)}
      />

      <button
        onClick={() => inputRef.current?.click()}
        className={styles.button}
      >
        + Add Document
      </button>

      <div className={styles.documentList}>
        {docs.map((doc, idx) => (
          <div key={doc.id} className={styles.docItem}>
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "0.5rem",
              }}
            >
              <span className={styles.docIcon}>
                <img src={pdf} />
              </span>
              <span className={styles.docName}>{doc.name}</span>
            </span>
            <span>
              {uploadPending && idx === docs.length - 1 ? (
                <svg
                  className={styles.spinner}
                  viewBox="0 0 50 50"
                  aria-hidden="true"
                >
                  <circle
                    className={styles.track}
                    cx="25"
                    cy="25"
                    r="20"
                    fill="none"
                    strokeWidth="4"
                  />
                  <circle
                    className={styles.indicator}
                    cx="25"
                    cy="25"
                    r="20"
                    fill="none"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="126"
                    strokeDashoffset="90"
                  />
                </svg>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  x="0px"
                  y="0px"
                  width="16"
                  height="16"
                  viewBox="0 0 50 50"
                  fill="green"
                  stroke="green"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                >
                  <path d="M 25 2 C 12.317 2 2 12.317 2 25 C 2 37.683 12.317 48 25 48 C 37.683 48 48 37.683 48 25 C 48 20.44 46.660281 16.189328 44.363281 12.611328 L 42.994141 14.228516 C 44.889141 17.382516 46 21.06 46 25 C 46 36.579 36.579 46 25 46 C 13.421 46 4 36.579 4 25 C 4 13.421 13.421 4 25 4 C 30.443 4 35.393906 6.0997656 39.128906 9.5097656 L 40.4375 7.9648438 C 36.3525 4.2598437 30.935 2 25 2 z M 43.236328 7.7539062 L 23.914062 30.554688 L 15.78125 22.96875 L 14.417969 24.431641 L 24.083984 33.447266 L 44.763672 9.046875 L 43.236328 7.7539062 z"></path>
                </svg>
              )}
            </span>
          </div>
        ))}
      </div>
    </aside>
  );
}
