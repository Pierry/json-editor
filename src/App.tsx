import { useCallback, useEffect, useMemo } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  ToggleButtonGroup,
  ToggleButton,
  Button,
  Container,
  Box,
  Tooltip,
  CssBaseline,
  ThemeProvider,
} from '@mui/material';
import LightModeIcon from '@mui/icons-material/LightMode';
import DarkModeIcon from '@mui/icons-material/DarkMode';
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import AutoFixHighIcon from '@mui/icons-material/AutoFixHigh';
import SaveIcon from '@mui/icons-material/Save';
import ClearIcon from '@mui/icons-material/Clear';

import { getTheme, editorThemes, type EditorTheme } from './theme';
import { useLocalStorage } from './hooks/useLocalStorage';
import { JsonEditor } from './components/JsonEditor';
import { DocumentList } from './components/DocumentList';
import { formatJson, validateJson, generateTitle, generatePreview } from './utils/json';
import type { SavedDocument } from './types';

function App() {
  const [themeMode, setThemeMode] = useLocalStorage<'light' | 'dark'>('json-editor-theme', 'light');
  const [editorTheme, setEditorTheme] = useLocalStorage<EditorTheme>('json-editor-editor-theme', 'github');
  const [fontSize, setFontSize] = useLocalStorage('json-editor-font-size', 14);
  const [indentSize, setIndentSize] = useLocalStorage<2 | 4>('json-editor-indent', 2);
  const [jsonContent, setJsonContent] = useLocalStorage('json-editor-content', '');
  const [documents, setDocuments] = useLocalStorage<SavedDocument[]>('json-editor-docs', []);

  const jsonError = validateJson(jsonContent);
  const theme = useMemo(() => getTheme(themeMode, editorTheme), [themeMode, editorTheme]);

  const handleBeautify = useCallback(() => {
    try {
      const formatted = formatJson(jsonContent, indentSize);
      setJsonContent(formatted);
    } catch {
      // JSON is invalid, do nothing
    }
  }, [jsonContent, indentSize, setJsonContent]);

  const handleSave = useCallback(() => {
    if (!jsonContent.trim() || jsonError) return;
    const doc: SavedDocument = {
      id: crypto.randomUUID(),
      title: generateTitle(jsonContent),
      preview: generatePreview(jsonContent, indentSize),
      content: jsonContent,
      createdAt: new Date().toISOString(),
    };
    setDocuments((prev) => [doc, ...prev]);
  }, [jsonContent, jsonError, indentSize, setDocuments]);

  const handleLoad = useCallback(
    (doc: SavedDocument) => {
      setJsonContent(doc.content);
    },
    [setJsonContent],
  );

  const handleDelete = useCallback(
    (id: string) => {
      setDocuments((prev) => prev.filter((d) => d.id !== id));
    },
    [setDocuments],
  );

  const handleClear = useCallback(() => {
    setJsonContent('');
  }, [setJsonContent]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'f') {
        e.preventDefault();
        handleBeautify();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [handleSave, handleBeautify]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static" color="default" elevation={0} sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Toolbar sx={{ gap: 1, flexWrap: 'wrap' }}>
          <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
            JSON Editor
          </Typography>

          {/* Editor theme selector */}
          <ToggleButtonGroup
            value={editorTheme}
            exclusive
            onChange={(_, val) => val && setEditorTheme(val)}
            size="small"
            aria-label="Tema do editor"
          >
            {(Object.keys(editorThemes) as EditorTheme[]).map((key) => (
              <ToggleButton
                key={key}
                value={key}
                sx={{
                  textTransform: 'none',
                  px: 1.5,
                  fontSize: '0.8rem',
                  gap: 0.5,
                }}
              >
                <Box
                  sx={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    bgcolor: editorThemes[key].colors[themeMode].primary,
                    flexShrink: 0,
                  }}
                />
                {editorThemes[key].label}
              </ToggleButton>
            ))}
          </ToggleButtonGroup>

          {/* Font size controls */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
            <Tooltip title="Diminuir fonte">
              <IconButton
                size="small"
                onClick={() => setFontSize((s) => Math.max(10, s - 2))}
                aria-label="Diminuir tamanho da fonte"
              >
                <RemoveIcon fontSize="small" />
              </IconButton>
            </Tooltip>
            <Typography variant="body2" sx={{ minWidth: 32, textAlign: 'center' }}>
              {fontSize}px
            </Typography>
            <Tooltip title="Aumentar fonte">
              <IconButton
                size="small"
                onClick={() => setFontSize((s) => Math.min(32, s + 2))}
                aria-label="Aumentar tamanho da fonte"
              >
                <AddIcon fontSize="small" />
              </IconButton>
            </Tooltip>
          </Box>

          {/* Indent toggle */}
          <ToggleButtonGroup
            value={indentSize}
            exclusive
            onChange={(_, val) => val && setIndentSize(val)}
            size="small"
            aria-label="Espaçamento de indentação"
          >
            <ToggleButton value={2}>2 sp</ToggleButton>
            <ToggleButton value={4}>4 sp</ToggleButton>
          </ToggleButtonGroup>

          {/* Light/Dark toggle */}
          <Tooltip title={themeMode === 'light' ? 'Tema escuro' : 'Tema claro'}>
            <IconButton
              onClick={() => setThemeMode(themeMode === 'light' ? 'dark' : 'light')}
              aria-label="Alternar tema"
            >
              {themeMode === 'light' ? <DarkModeIcon /> : <LightModeIcon />}
            </IconButton>
          </Tooltip>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 3 }}>
        <JsonEditor
          value={jsonContent}
          onChange={setJsonContent}
          fontSize={fontSize}
          indentSize={indentSize}
          error={jsonError}
        />

        {/* Action buttons */}
        <Box sx={{ display: 'flex', gap: 1, mt: 2, flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            startIcon={<AutoFixHighIcon />}
            onClick={handleBeautify}
            disabled={!jsonContent.trim() || !!jsonError}
          >
            Beautify
          </Button>
          <Button
            variant="outlined"
            startIcon={<SaveIcon />}
            onClick={handleSave}
            disabled={!jsonContent.trim() || !!jsonError}
          >
            Salvar
          </Button>
          <Button
            variant="text"
            startIcon={<ClearIcon />}
            onClick={handleClear}
            disabled={!jsonContent.trim()}
            color="inherit"
          >
            Limpar
          </Button>
        </Box>

        {/* Saved documents list */}
        <DocumentList documents={documents} onLoad={handleLoad} onDelete={handleDelete} />
      </Container>
    </ThemeProvider>
  );
}

export default App;
