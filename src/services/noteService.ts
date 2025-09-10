import axios from 'axios';
import type { Note }from "../types/note";


const myToken = import.meta.env.VITE_NOTEHUB_TOKEN;

const user = axios.create({
    baseURL:" https://notehub-public.goit.study/api",
    headers: {Authorization: `Bearer ${myToken}`,
    }
});

export interface FetchNotesResponse {
    notes: Note[];
    page: number;
    perPage: number;
    totalPages: number;
}

export async function fetchNotes(
    page:number,
    perPage: number,
    search: string
):Promise <FetchNotesResponse> {
    const params: {
        page: number;
        perPage: number;
        search?: string;
    } = {
        page,
        perPage,
    };
    if (search?.trim() !==""){
        params.search = search.trim();}

    const res  = await user.get<FetchNotesResponse>("/notes",
        {params}
    );
    return res.data;
}

export async function createNote(NewNote:Note):Promise<Note>{
    const res = await user.post<Note>("/notes",NewNote);
    return res.data
}

export async function deleteNote (id:string): Promise<Note>{ 
    const res = await user.delete<Note>(`/notes/${id}`);
return res.data;}

