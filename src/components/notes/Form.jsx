import { useState, useRef, useContext } from 'react';

import { Box, TextField, ClickAwayListener, Button, IconButton } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Close as CloseIcon, Check as CheckIcon } from '@mui/icons-material';
import { v4 as uuid } from 'uuid';

import { DataContext } from '../../context/DataProvider';

const Container = styled(Box)`
    display: flex;
    flex-direction: column;
    margin: auto;
    box-shadow: 0 1px 2px 0 rgb(60 64 67 / 30%), 0 2px 6px 2px rgb(60 64 67 / 15%);
    border-color: #e0e0e0;
    width: 600px;
    border-radius: 8px;
    min-height: 30px;
    padding: 10px 15px;
    transition: all 0.2s ease-in-out;
    &:hover {
        box-shadow: 0 2px 4px 0 rgb(60 64 67 / 30%), 0 4px 12px 4px rgb(60 64 67 / 15%);
    }
`

const ActionContainer = styled(Box)`
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 10px;
    padding-top: 10px;
`

const ButtonGroup = styled(Box)`
    display: flex;
    gap: 8px;
    margin-left: auto;
`

const SaveButton = styled(Button)`
    background-color: #1976d2;
    color: white;
    text-transform: none;
    border-radius: 4px;
    padding: 6px 16px;
    font-size: 14px;
    &:hover {
        background-color: #1565c0;
    }
`

const CancelButton = styled(Button)`
    color: #5f6368;
    text-transform: none;
    border-radius: 4px;
    padding: 6px 16px;
    font-size: 14px;
    &:hover {
        background-color: #f1f3f4;
    }
`

const PlaceholderText = styled(Box)`
    color: #5f6368;
    font-size: 16px;
    cursor: text;
    padding: 12px 0;
`

const note = {
    id: '',
    heading: '',
    text: ''
}

const Form = () => {

    const [showTextField, setShowTextField] = useState(false);
    const [addNote, setAddNote] = useState({ ...note, id: uuid() });

    const { setNotes } = useContext(DataContext);

    const containerRef = useRef();

    const handleSave = () => {
        if (addNote.heading.trim() || addNote.text.trim()) {
            setNotes(prevArr => [addNote, ...prevArr]);
        }
        handleClose();
    }

    const handleClose = () => {
        setShowTextField(false);
        containerRef.current.style.minHeight = '30px';
        setAddNote({ ...note, id: uuid() });
    }

    const handleClickAway = () => {
        if (showTextField) {
            handleSave();
        }
    }

    const onTextAreaClick = () => {
        setShowTextField(true);
        containerRef.current.style.minHeight = '120px';
    }

    const onTextChange = (e) => {
        let changedNote = { ...addNote, [e.target.name]: e.target.value };
        setAddNote(changedNote);
    }

    const handleKeyPress = (e) => {
        if (e.key === 'Escape') {
            handleClose();
        } else if (e.key === 'Enter' && e.ctrlKey) {
            handleSave();
        }
    }

    return (
        <ClickAwayListener onClickAway={handleClickAway}>
            <Container ref={containerRef}>
                {showTextField ? (
                    <>
                        <TextField
                            placeholder="Title"
                            variant="standard"
                            InputProps={{ disableUnderline: true }}
                            style={{ marginBottom: 10 }}
                            onChange={(e) => onTextChange(e)}
                            onKeyDown={handleKeyPress}
                            name='heading'
                            value={addNote.heading}
                            autoFocus
                        />
                        <TextField
                            placeholder="Take a note..."
                            multiline
                            rows={3}
                            maxRows={Infinity}
                            variant="standard"
                            InputProps={{ disableUnderline: true }}
                            onChange={(e) => onTextChange(e)}
                            onKeyDown={handleKeyPress}
                            name='text'
                            value={addNote.text}
                        />
                        <ActionContainer>
                            <Box style={{ fontSize: '12px', color: '#5f6368' }}>
                                Press Ctrl+Enter to save • Esc to cancel
                            </Box>
                            <ButtonGroup>
                                <CancelButton onClick={handleClose}>
                                    Cancel
                                </CancelButton>
                                <SaveButton
                                    onClick={handleSave}
                                    disabled={!addNote.heading.trim() && !addNote.text.trim()}
                                >
                                    <CheckIcon fontSize="small" style={{ marginRight: 4 }} />
                                    Save Note
                                </SaveButton>
                            </ButtonGroup>
                        </ActionContainer>
                    </>
                ) : (
                    <PlaceholderText onClick={onTextAreaClick}>
                        Take a note...
                    </PlaceholderText>
                )}
            </Container>
        </ClickAwayListener>
    )
}

export default Form;