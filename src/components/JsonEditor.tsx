import { useCallback, useEffect, useRef } from 'react';
import { Box, Typography, useTheme } from '@mui/material';
import { formatJson } from '../utils/json';

interface JsonEditorProps {
  value: string;
  onChange: (value: string) => void;
  fontSize: number;
  indentSize: number;
  error: string | null;
}

export function JsonEditor({ value, onChange, fontSize, indentSize, error }: JsonEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const muiTheme = useTheme();
  const indentSizeRef = useRef(indentSize);
  indentSizeRef.current = indentSize;

  // Sync textarea when parent forces a new value (beautify, load doc, clear)
  useEffect(() => {
    const ta = textareaRef.current;
    if (ta && ta.value !== value) {
      ta.value = value;
    }
  }, [value]);

  const syncToParent = useCallback(() => {
    const ta = textareaRef.current;
    if (ta) onChange(ta.value);
  }, [onChange]);

  const handlePaste = useCallback(
    (e: React.ClipboardEvent<HTMLTextAreaElement>) => {
      const ta = textareaRef.current;
      if (!ta) return;

      // Only auto-format when editor is empty (full paste)
      if (!ta.value.trim()) {
        e.preventDefault();
        const pasted = e.clipboardData.getData('text');
        let text: string;
        try {
          text = formatJson(pasted, indentSizeRef.current);
        } catch {
          text = pasted;
        }
        // execCommand preserves undo stack
        document.execCommand('selectAll');
        document.execCommand('insertText', false, text);
        syncToParent();
        return;
      }
      // If editor has content, let browser paste normally at cursor
    },
    [syncToParent],
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      const ta = textareaRef.current;
      if (!ta) return;

      const spaces = ' '.repeat(indentSizeRef.current);

      if (e.key === 'Enter') {
        e.preventDefault();
        const pos = ta.selectionStart;
        const text = ta.value;

        // Get current line's indentation
        const lineStart = text.lastIndexOf('\n', pos - 1) + 1;
        const lineText = text.slice(lineStart, pos);
        const currentIndent = lineText.match(/^(\s*)/)?.[1] ?? '';

        const charBefore = text[pos - 1];
        const charAfter = text[pos];

        // Between { } or [ ] → expand block
        if (
          (charBefore === '{' && charAfter === '}') ||
          (charBefore === '[' && charAfter === ']')
        ) {
          const inner = '\n' + currentIndent + spaces;
          const closing = '\n' + currentIndent;
          document.execCommand('insertText', false, inner + closing);
          // Move cursor back to inner line
          ta.selectionStart = ta.selectionEnd = pos + inner.length;
          syncToParent();
          return;
        }

        // After { or [ → add one level of indent
        if (charBefore === '{' || charBefore === '[') {
          document.execCommand('insertText', false, '\n' + currentIndent + spaces);
          syncToParent();
          return;
        }

        // Default → maintain current indentation
        document.execCommand('insertText', false, '\n' + currentIndent);
        syncToParent();
        return;
      }

      // Tab: insert spaces
      if (e.key === 'Tab') {
        e.preventDefault();
        document.execCommand('insertText', false, spaces);
        syncToParent();
      }
    },
    [syncToParent],
  );

  return (
    <Box sx={{ mt: 2 }}>
      <textarea
        ref={textareaRef}
        defaultValue={value}
        onInput={syncToParent}
        onPaste={handlePaste}
        onKeyDown={handleKeyDown}
        placeholder="Cole seu JSON aqui..."
        spellCheck={false}
        aria-label="JSON editor"
        style={{
          width: '100%',
          minHeight: 300,
          padding: 16,
          fontFamily: '"JetBrains Mono", monospace',
          fontSize: `${fontSize}px`,
          fontWeight: 700,
          lineHeight: 1.6,
          tabSize: indentSize,
          color: muiTheme.palette.primary.main,
          caretColor: muiTheme.palette.primary.main,
          backgroundColor: muiTheme.palette.background.paper,
          border: `1px solid ${muiTheme.palette.primary.main}40`,
          borderRadius: 12,
          outline: 'none',
          resize: 'vertical',
          boxSizing: 'border-box',
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = muiTheme.palette.primary.main;
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = `${muiTheme.palette.primary.main}40`;
        }}
      />
      {error && (
        <Typography variant="caption" color="error" sx={{ mt: 0.5, ml: 1.5 }}>
          {error}
        </Typography>
      )}
    </Box>
  );
}
