import { useState } from 'react';

const TodoPage = () => {
  const [todos, setTodos] = useState([]); // Listeleme (Read) için state [cite: 20]
  const [inputValue, setInputValue] = useState('');

  // 1. Ekle İşlemi (Create) [cite: 19]
  const addTodo = () => {
    if (inputValue.trim()) {
      setTodos([...todos, { id: Date.now(), text: inputValue, completed: false }]);
      setInputValue('');
    }
  };

  // 2. Güncelleme İşlemi (Update) [cite: 21]
  const toggleTodo = (id) => {
    setTodos(todos.map(todo => 
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ));
  };

  // 3. Silme İşlemi (Delete) [cite: 22]
  const deleteTodo = (id) => {
    setTodos(todos.filter(todo => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">İsmail'in Görev Listesi</h1>
        
        {/* Ekleme Alanı */}
        <div className="flex gap-2 mb-6">
          <input 
            type="text" 
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="flex-1 border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Yeni görev ekle..."
          />
          <button onClick={addTodo} className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">Ekle</button>
        </div>

        {/* Listeleme Alanı [cite: 20] */}
        <ul className="space-y-3">
          {todos.map(todo => (
            <li key={todo.id} className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border">
              <span 
                onClick={() => toggleTodo(todo.id)} 
                className={`flex-1 cursor-pointer ${todo.completed ? 'line-through text-gray-400' : 'text-gray-700'}`}
              >
                {todo.text}
              </span>
              <button onClick={() => deleteTodo(todo.id)} className="text-red-500 hover:text-red-700 ml-4 font-bold">Sil</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default TodoPage;