import { useState } from "react";

// The form for submitting books.
export default function AddBookForm({ setBooks }) {
    let placeholderForm = {
    title: "",
    author: "",
    genre: "",
    synopsis: "",
    category: "Reading" // Default column 
    };

    let categories = ["Finished", "Reading", "Plan to Read"];

    const [form, setForm] = useState(placeholderForm);
    
    // Update form state
    function handleChange(e) {
        let inputName = e.target.name;
        let inputValue = e.target.value;

        let newForm = {}

        for (let traits in form) {
            newForm[traits] = form[traits];
        }

        newForm[inputName] = inputValue;
        setForm(newForm) 
    }; 

    async function submit(e) { // Add a book with all the information after submitting, then render
        e.preventDefault();

        let response = await fetch("/api/addbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
        });

        setBooks(await response.json());
    }

  return (
    <form onSubmit={submit} style={{ justifyContent: "center", margin:"20px"}}>

      <input required name="title" placeholder="Title" value={form.title} onChange={handleChange}/>
      <input required name="author" placeholder="Author" value={form.author} onChange={handleChange} />
      <input required name="genre" placeholder="Genre" value={form.genre} onChange={handleChange}/>
      <input name="synopsis" placeholder="Synopsis" value={form.synopsis} onChange={handleChange} />

      <select name="category" value={form.category} onChange={handleChange}>
        {categories.map((category) => (
          <option value={category}> {category} </option>
        ))};

      </select>

      <button type="submit"> Add </button>

    </form>
  );
}