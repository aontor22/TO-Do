import { useEffect, useMemo, useState } from "react";
import { getToDo } from "../services/toDoServices";



export function useToDo(){
    const store = useMemo(() => getToDo(), []);
    const [items, setItems] = useState(store.getAll());
    const [filter, setFilter] = useState("all");
    const [query, setQuery] = useState("");

    useEffect(() => {
        const unsub = store.subscribe((next) => setItems(next));
        return unsub;
    }, [store]);

    const filtered = useMemo(() => {
        let list = items;
        if (filter === "active") list = list.filter(i => !i.done);
        if (filter === "done") list = list.filter(i => i.done);
        if (query.trim()){
            const q = query.toLowerCase();
            list = list.filter(i => i.title.toLowerCase().includes(q));
        }
        return list;
    }, [items, filter, query]);

    const counts = useMemo(() => ({
        all: items.length,
        active: items.filter(i => !i.done).length,
        done: items.filter(i => i.done).length
    }),[items]);

    const add = (text) => store.add(text);
    const toggle = (id) => store.toggle(id);
    const remove = (id) => store.remove(id);
    const clearCompleted = () => store.clearCompleted();

    return { items, filtered, counts, filter, setFilter, query, setQuery, add, toggle, remove, clearCompleted}
}