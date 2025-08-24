import { useContext } from 'react';

import { Card, CardContent, CardActions, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { ArchiveOutlined as Archive, DeleteOutlineOutlined as Delete } from '@mui/icons-material';

import { DataContext } from '../../context/DataProvider';

const StyledCard = styled(Card)`
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    width: 240px;
    margin: 8px;
    box-shadow: none;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    &:hover {
        box-shadow: 0 1px 2px 0 rgb(60 64 67 / 30%), 0 2px 6px 2px rgb(60 64 67 / 15%);
    }
`

const ActionIcon = styled('div')`
    padding: 8px;
    border-radius: 50%;
    cursor: pointer;
    transition: background-color 0.2s ease-in-out;
    &:hover {
        background-color: rgba(0, 0, 0, 0.04);
    }
`

const Note = ({ note }) => {

    const { notes, setNotes, setArchiveNotes, setDeleteNotes } = useContext(DataContext);

    const archiveNote = (noteToArchive) => {
        const updatedNotes = notes.filter(data => data.id !== noteToArchive.id);
        setNotes(updatedNotes);
        setArchiveNotes(prevArr => [noteToArchive, ...prevArr]);
    }

    const deleteNote = (noteToDelete) => {
        const updatedNotes = notes.filter(data => data.id !== noteToDelete.id);
        setNotes(updatedNotes);
        setDeleteNotes(prevArr => [noteToDelete, ...prevArr]);
    }

    return (
        <StyledCard>
            <CardContent>
                <Typography variant="h6" style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>
                    {note.heading}
                </Typography>
                <Typography variant="body2" style={{ color: '#5f6368', lineHeight: 1.4 }}>
                    {note.text}
                </Typography>
            </CardContent>
            <CardActions style={{ justifyContent: 'flex-end', padding: '8px' }}>
                <ActionIcon>
                    <Archive
                        fontSize="small"
                        style={{ color: '#5f6368' }}
                        onClick={() => archiveNote(note)}
                        titleAccess="Archive"
                    />
                </ActionIcon>
                <ActionIcon>
                    <Delete
                        fontSize="small"
                        style={{ color: '#5f6368' }}
                        onClick={() => deleteNote(note)}
                        titleAccess="Delete"
                    />
                </ActionIcon>
            </CardActions>
        </StyledCard>
    )
}

export default Note;