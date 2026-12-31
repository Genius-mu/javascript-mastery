"use client";

import { useId, useMemo, useRef } from "react";
import { tokenize } from "@/lib/highlight";

function Highlighted({ code }: { code: string }) {
  const tokens = useMemo(() => tokenize(code), [code]);
  return tokens.map((token, index) =>
    token.kind === "plain" ? (
      token.text
    ) : (
      <span key={index} className={`tok-${token.kind}`}>
        {token.text}
      </span>
    )
  );
}

interface CodeEditorProps {
  value: string;
  onChange: (value: string) => void;
  /** Called on Ctrl+Enter or Cmd+Enter. */
  onRun?: () => void;
  label?: string;
  minLines?: number;
}

export function CodeEditor({
  value,
  onChange,
  onRun,
  label = "JavaScript editor",
  minLines = 6
}: CodeEditorProps) {
  const hintId = useId();
  const escaped = useRef(false);
  const lines = Math.max(minLines, value.split("\n").length + 1);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((event.ctrlKey || event.metaKey) && event.key === "Enter") {
      event.preventDefault();
      onRun?.();
      return;
    }
    // Escape then Tab leaves the editor, so keyboard users are never trapped.
    if (event.key === "Escape") {
      escaped.current = true;
      return;
    }
    if (event.key === "Tab" && !event.shiftKey && !escaped.current) {
      event.preventDefault();
      const area = event.currentTarget;
      const start = area.selectionStart;
      onChange(`${value.slice(0, start)}  ${value.slice(area.selectionEnd)}`);
      requestAnimationFrame(() => area.setSelectionRange(start + 2, start + 2));
    }
    escaped.current = false;
  };

  return (
    <div className="code-surface code-editor">
      {/* Both layers share one grid cell, so they always scroll and size together. */}
      <div className="code-editor-grid" style={{ minHeight: `calc(${lines} * 1.6em + 2rem)` }}>
        <pre aria-hidden="true">
          <Highlighted code={value} />
          {"\n"}
        </pre>
        <textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          onKeyDown={handleKeyDown}
          aria-label={label}
          aria-describedby={hintId}
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          autoComplete="off"
          wrap="off"
        />
      </div>
      <span id={hintId} className="sr-only">
        Press Escape then Tab to leave the editor. Press Control and Enter to run the code.
      </span>
    </div>
  );
}

export function CodeBlock({ code, className = "" }: { code: string; className?: string }) {
  return (
    <pre className={`code-surface ${className}`} tabIndex={0}>
      <code>
        <Highlighted code={code} />
      </code>
    </pre>
  );
}
