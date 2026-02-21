import css from './SearchBox.module.css';

type PropsSearch = {
    topic: string;
    onChange: (topic: string) => void;
}


export default function SearchBox({topic, onChange} : PropsSearch) {

    return (
        <input
            className={css.input}
            type="text"
            placeholder="Search notes"
            value={topic}
            onChange={(e) => onChange(e.target.value)}
        />

    )
}