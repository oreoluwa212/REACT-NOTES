import { useContext } from 'react';

import { Card, CardContent, CardActions, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { UnarchiveOutlined as Unarchive, DeleteOutlineOutlined as Delete } from '@mui/icons-material';

import { DataContext } from '../../context/DataProvider';

const StyledCard = styled(Card)`
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    width: 240px;
    margin: 8px;
    box-shadow: none;
    opacity: 0.8;
    &:hover {
        opacity: 1;
        box-shadow: 0 1px 2px 0 rgb(60 64 67 / 30%), 0 2px 6px 2px rgb(60 64 67 / 15%);
    }
`

const Archive = ({ archive }) => {

    const { notes, setNotes, archiveNotes, setArchiveNotes, setDeleteNotes } = useContext(DataContext);

    const unArchiveNote = (note) => {
        const updatedArchiveNotes = archiveNotes.filter(data => data.id !== note.id);
        setArchiveNotes(updatedArchiveNotes);
        setNotes(prevArr => [note, ...prevArr]);
    }

    const deleteNote = (note) => {
        const updatedArchiveNotes = archiveNotes.filter(data => data.id !== note.id);
        setArchiveNotes(updatedArchiveNotes);
        setDeleteNotes(prevArr => [note, ...prevArr]);
    }

    return (
        <StyledCard>
            <CardContent>
                <Typography variant="h6" style={{ fontSize: '16px', fontWeight: 500, marginBottom: '8px' }}>
                    {archive.heading}
                </Typography>
                <Typography variant="body2" style={{ color: '#5f6368', lineHeight: 1.4 }}>
                    {archive.text}
                </Typography>
            </CardContent>
            <CardActions>
                <Unarchive
                    fontSize="small"
                    style={{ marginLeft: 'auto', cursor: 'pointer', color: '#5f6368' }}
                    onClick={() => unArchiveNote(archive)}
                    titleAccess="Restore"
                />
                <Delete
                    fontSize="small"
                    style={{ cursor: 'pointer', color: '#5f6368' }}
                    onClick={() => deleteNote(archive)}
                    titleAccess="Delete forever"
                />
            </CardActions>
        </StyledCard>
    )
}

export default Archive;