import Note from "../models/Notes.js";


export async function getAllNotes(req,res){
    try{
        const notes = await Note.find().sort({ createdAt: -1 });
        res.status(200).json(notes);

    }
    catch(error){
        console.error("Error fetching notes:", error);
        res.status(500).json({message: "Error fetching notes"});
    }
}

export async function getNoteById(req,res){
    try{
        const note = await Note.findById(req.params.id);
        if (!note) {
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json(note);
    }
    catch(error){
        res.status(500).json({message: "Error fetching note"});
    }}

export async function createNote(req,res){
    try{
        const note = new Note({
            title: req.body.title,
            content: req.body.content
        });
        const savedNote = await note.save();
        res.status(201).json({message: "note created successfully!", note: savedNote});
    }
    catch(error){
        res.status(500).json({message: "Error creating note:" + error.message});
    }
}
export async function updateNote(req,res){
    try{
        const note = await Note.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!note) {
            return res.status(404).json({message: "Note not found"});
        }
        const updatedNote = await note.save();
        res.status(200).json({message: "note updated successfully!", note: updatedNote});
    }
    catch(error){
        res.status(500).json({message: "Error updating note"});
    }
}
export async function deleteNote(req,res){
    try{
        const note = await Note.findByIdAndDelete(req.params.id);
        if (!note) {
            return res.status(404).json({message: "Note not found"});
        }
        res.status(200).json({message: "note deleted successfully!"});
    }
    catch(error){
        res.status(500).json({message: "Error deleting note"});
    }
}