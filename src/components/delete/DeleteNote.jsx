import { useContext } from 'react';

import { Card, CardContent, CardActions, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { RestoreFromTrashOutlined as Restore, DeleteForeverOutlined as DeleteForever } from '@mui/icons-material';

import { DataContext } from '../../context/DataProvider';

const StyledCard = styled(Card)`
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    width: 240px;
    margin: 8px;
    box-shadow: none;
    opacity: 0.6;
    background-color: #fafafa;
    &:hover {
        opacity: 1;
        box-shadow: 0 1px 2px 0 rgb(60 64 67 / 30%), 0 2px 6px 2px rgb(60 64 67 / 15%);
        background-color: #ffffff;
    }
`

const DeleteNote = ({ deleteNote }) => {

    const { notes, setNotes, deleteNotes, setDeleteNotes } = useContext(DataContext);

    const restoreNote = (note) => {
        const updatedDeleteNotes = deleteNotes.filter(data => data.id !== note.id);
        setDeleteNotes(updatedDeleteNotes);
        setNotes(prevArr => [note, ...prevArr]);
    }

    const removeNote = (note) => {
        const updatedDeleteNotes = deleteNotes.filter(data => data.id !== note.id);
        setDeleteNotes(updatedDeleteNotes);
    }

    return (
        <StyledCard>
            <CardContent>
                <Typography variant="h6" style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px', color: '#5f6368' }}>
                    {deleteNote.heading}
                </Typography>
                <Typography variant="body2" style={{ color: '#80868b', lineHeight: 1.4 }}>
                    {deleteNote.text}
                </Typography>
            </CardContent>
            <CardActions>
                <Restore
                    fontSize="small"
                    style={{ marginLeft: 'auto', cursor: 'pointer', color: '#5f6368' }}
                    onClick={() => restoreNote(deleteNote)}
                    titleAccess="Restore"
                />
                <DeleteForever
                    fontSize="small"
                    style={{ cursor: 'pointer', color: '#d93025' }}
                    onClick={() => removeNote(deleteNote)}
                    titleAccess="Delete forever"
                />
            </CardActions>
        </StyledCard>
    )
}

export default DeleteNote;