import css from "./App.module.css";
import NoteList from "../NoteList/NoteList";
import { useQuery } from "@tanstack/react-query";
import { fetchNotes } from '../../services/noteService'
import type {NotesResponse} from '../../services/noteService'

export default function App() {


  const { data, isLoading, isError } = useQuery <NotesResponse>({
    queryKey: ["notes"], 
    queryFn: () => fetchNotes(), 
  });

  const notes = data?.notes ?? [];
 

  return (
    <div className={css.app}>
      <header className={css.toolbar}>


        { isLoading && <p>Loading... Please wait</p> }
        {isError && <p>Error loading notes</p>}
        
        {notes.length > 0 && <NoteList notes={notes} />}
        
      {/* Компонент SearchBox */}
      {/* Пагінація */}
      {/* Кнопка створення нотатки */}
    </header>
  </div>
  )
}


