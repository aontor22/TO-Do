import React, { useState } from "react";
import "./toDo.css";
import { useToDo } from "../hooks/useToDo";
import AddIcon from "../assets/sticky-notes (1).png";

const ToDoUI = () => {
    const { filtered, counts, filter, setFilter, query, setQuery, add, toggle, remove, clearCompleted } = useToDo();

    const [text, setText] = useState("");

    function submit(e) {
        e.preventDefault();
        if (!text?.trim()) return;
        add(text.trim());
        setText("");
    }

    return (
        <div className="container">
            <div className="insideContainer">
                <h1 className="brand">My Tasks</h1>
                <form className="addBar" onSubmit={submit}>
                    <input
                        className="input"
                        name="input"
                        placeholder="Add Tasks"
                        value={text ?? ""}
                        onChange={(e) => setText(e.target.value ?? "")}
                    />
                    <button className="btn" type="submit" aria-label="Add">
                        <img className="add-icon" src={AddIcon} alt="Add task" />
                    </button>
                </form>
                <div className="toolbar">
                    <div className="filters">
                        <button
                            className={`chip ${filter === "all" ? "active" : ""}`}
                            onClick={() => setFilter("all")}
                        >
                            All ({counts.all})
                        </button>
                        <button
                            className={`chip ${filter === "active" ? "active" : ""}`}
                            onClick={() => setFilter("active")}
                        >
                            Active ({counts.active})
                        </button>
                        <button
                            className={`chip ${filter === "done" ? "active" : ""}`}
                            onClick={() => setFilter("done")}
                        >
                            Done ({counts.done})
                        </button>
                    </div>

                    <input
                        className="search"
                        name="search"
                        placeholder="Search............"
                        value={query ?? ""}
                        onChange={(e) => setQuery(e.target.value ?? "")}
                    />
                </div>
                <div className="scrollArea">
                    <ul className="list">
                        {filtered.map((item) => (
                            <li key={item.id} className={`row ${item.done ? "done" : ""}`}>
                                <label className="checkWrap">
                                    <input
                                        type="checkbox"
                                        checked={!!item.done}     
                                        onChange={() => toggle(item.id)}
                                    />
                                    <span className="check" />
                                </label>

                                <span className="title">{item.title}</span>

                                <button
                                    className="del"
                                    onClick={() => remove(item.id)}
                                    aria-label="Delete"
                                >
                                    X
                                </button>
                            </li>
                        ))}

                        {!filtered.length && <li className="empty">No items</li>}
                    </ul>
                </div>

                <div className="footerBar">
                    <button className="ghost" onClick={clearCompleted}>
                        Clear completed
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ToDoUI;
