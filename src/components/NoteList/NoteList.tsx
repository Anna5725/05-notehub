import css from "./NoteList.module.css";
import type {Note} from "../../types/note";
import  {deleteNote} from "../../services/noteService";
import {useMutation, useQueryClient} from "@tanstack/react-query";

export interface NoteListProps {
notes: Note[];
}

export default function NoteList ({notes}: NoteListProps){
    const queryClient = useQueryClient();
    const mutation = useMutation ({
        mutationFn:(id: string)=> deleteNote (id),
        onSuccess: ()=> {
            queryClient.invalidateQueries({queryKey:["notes"]});
        },
    });
return (
<ul className={css.list}>
	{notes.map((note)=>(
<li key={note.id} 
className={css.listItem}>
  <h2 className={css.title}>{note.title}</h2>
  <p className={css.content}>{note.content}</p>
  <div className={css.footer}>
    <span className={css.tag}>{note.tag}</span>
    <button 
    type = "button"
    className={css.button}
    onClick = {()=> mutation.mutate(note.id)}
    >Delete
    </button>
    <button 
    type="button"
    className={css.button}>Create note +</button>
  </div>
</li>))}
</ul>);
}