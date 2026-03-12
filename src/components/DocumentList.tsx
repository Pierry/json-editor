import {
  List,
  ListItemButton,
  ListItemText,
  IconButton,
  Typography,
  Paper,
  Box,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import type { SavedDocument } from '../types';

interface DocumentListProps {
  documents: SavedDocument[];
  onLoad: (doc: SavedDocument) => void;
  onDelete: (id: string) => void;
}

export function DocumentList({ documents, onLoad, onDelete }: DocumentListProps) {
  if (documents.length === 0) {
    return (
      <Paper sx={{ p: 3, mt: 3, textAlign: 'center' }} variant="outlined">
        <Typography color="text.secondary">
          Nenhum documento salvo ainda. Edite um JSON e clique em Salvar.
        </Typography>
      </Paper>
    );
  }

  return (
    <Paper sx={{ mt: 3 }} variant="outlined">
      <List disablePadding>
        {documents.map((doc, index) => (
          <ListItemButton
            key={doc.id}
            onClick={() => onLoad(doc)}
            divider={index < documents.length - 1}
            sx={{ alignItems: 'flex-start' }}
          >
            <ListItemText
              primary={doc.title}
              secondary={
                <Box component="span">
                  <Typography
                    component="span"
                    variant="caption"
                    sx={{
                      fontFamily: '"JetBrains Mono", monospace',
                      display: 'block',
                      mt: 0.5,
                      opacity: 0.7,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      maxWidth: '100%',
                    }}
                  >
                    {doc.preview}
                  </Typography>
                  <Typography component="span" variant="caption" color="text.secondary">
                    {new Date(doc.createdAt).toLocaleString('pt-BR')}
                  </Typography>
                </Box>
              }
            />
            <IconButton
              edge="end"
              aria-label="Excluir documento"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(doc.id);
              }}
              sx={{ mt: 1 }}
            >
              <DeleteIcon />
            </IconButton>
          </ListItemButton>
        ))}
      </List>
    </Paper>
  );
}
