const key = "todo.neumorph.v1";
let _instance = null;
let _idCounter = 0;

class setToDoUI{
    constructor(){
        this.items = this._load();
        this.listeners = new Set();
    }

    _load(){
        try{
            const raw = localStorage.getItem(key);
            return raw ? JSON.parse(raw) : [];
        }
        catch{
            return [];
        }
    }
    
    _save(){
        localStorage.setItem(key, JSON.stringify(this.items));
    }

    _emit(){
        this._save();
        for (const fn of this.listeners) fn(this.items);
    }

    getAll(){
        return [...this.items];
    }

    add(text){
        const title = text?.trim();
        if (!title) return;
        const id = `${Date.now()}_${_idCounter++}`;
        this.items.unshift({id, title, done: false, createdAt: Date.now()});
        this._emit();
    }

    toggle(id){
        const t = this.items.find(i => i.id === id);
        if (t) {t.done = !t.done; this._emit();}
    }

    remove(id){
        this.items = this.items.filter(i => i.id !== id);
        this._emit();
    }

    clearCompleted(){
        this.items = this.items.filter(i => !i.done);
        this._emit();
    }

    subscribe(fn){
        this.listeners.add(fn);
        return () => this.listeners.delete(fn);
    }
}

export function getToDo(){
    if (!_instance) _instance = new setToDoUI();
    return _instance;
}