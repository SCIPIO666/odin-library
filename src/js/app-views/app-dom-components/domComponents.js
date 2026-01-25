
export default class UiComponents {

    constructImageUrl(title) {
        const colors = ["3d5a80", "ee6c4d", "98c1d9", "293241"];
        const index = title ? title.length : 0;
        const color = colors[index % colors.length];
        const encodedTitle = encodeURIComponent(title || "New Book");
        return `https://placehold.jp/24/${color}/ffffff/200x300.png?text=${encodedTitle}`;
    }
    generateUpdateBookObject(){
        const obj=this.generateBookObject();
        const {title,authors,pages,genres}= obj;

        return{title,authors,pages,genres}

    }
    generateBookObject() {
        const id = crypto.randomUUID();
        const title = document.getElementById("book-title-input").value;
        const authors = document.getElementById("book-authors-input").value.split(",");
        const pages = document.getElementById("book-pages-input").value;
        const genres = document.getElementById("book-genres-input").value.split(",");  
        const imageUrl = this.constructImageUrl(title);
        const isRead = false;

        return { id, title, authors, pages, imageUrl, genres, isRead };
    }

    attachMultipleItemsFromArray(array, parent, ListType) {
        array.forEach(item => {
            const listItem = document.createElement("div");
            listItem.classList.add(ListType);
            listItem.textContent = item; 
            parent.appendChild(listItem);
        });
    }

    createBookCard(bookObject) {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.setAttribute('id', bookObject.id);
        card.dataset.isRead = bookObject.isRead;
        card.dataset.id = bookObject.id;

        const bookCover = document.createElement('img');
        bookCover.src = bookObject.imageUrl;
        bookCover.alt = bookObject.title;

        const titleDiv = document.createElement("h3");
        titleDiv.className = 'title';
        titleDiv.textContent =` Title: ${bookObject.title}`;

        const pagesDiv = document.createElement("p");
        pagesDiv.className = 'pages';
        pagesDiv.innerHTML = `<span class="page-title">Pages</span>: ${bookObject.pages} pages`;

        const bookInfoDiv = document.createElement("div");
        bookInfoDiv.className = 'bookInfo';

        const authorsDiv = document.createElement('div');
        authorsDiv.className = 'authors';
        const heading=document.createElement("h5");
        heading.textContent="Authors:";
        authorsDiv.appendChild(heading);
        this.attachMultipleItemsFromArray(bookObject.authors, authorsDiv, "author");

        const genresDiv = document.createElement('div');
        genresDiv.className = 'genres';
        const genreHeading=document.createElement("h5");
        genreHeading.textContent="Genres:";
        genresDiv.appendChild(genreHeading);
        this.attachMultipleItemsFromArray(bookObject.genres, genresDiv, "genre");

        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'book-actions';
        actionsDiv.innerHTML = `
            <button class="edit action">edit</button>
            <button class="delete action">delete</button>
            <button class="mark-as-read action">${bookObject.isRead ? 'unread' : 'read'}</button>
        `;

        card.appendChild(bookCover);
        bookInfoDiv.append(titleDiv, pagesDiv, authorsDiv, genresDiv);
        card.append(bookInfoDiv, actionsDiv);

        return card;
    }
    generateBooksGrid(booksArray) {
        const container = document.querySelector('.container');
        container.innerHTML = "";
        booksArray.forEach(book => {
            const card = this.createBookCard(book);
            container.appendChild(card);
        });
    }
    renderSingleBook(book){
           container.innerHTML = ""; 
            const card = this.createBookCard(book);
            container.appendChild(card);
    
    }
    addNewBookToGrid(object){
        const newBookCard=this.createBookCard(object);
        const ctn=document.querySelector(".container");
        ctn.appendChild(newBookCard);
        console.log("Book added:", object);
    }
    createAddBookForm() {
        const form = document.createElement("form");
        form.classList.add("new-book-form");
        
        const bookFields = [
            { name: "title", type: "text", placeholder: "Book Title" },
            { name: "authors", type: "text", placeholder: "Author1, Author2" },
            { name: "pages", type: "number", placeholder: "Total Pages" },
            { name: "genres", type: "text", placeholder: "Fiction, History,Non-Fiction" }
        ];

        bookFields.forEach(fieldData => {
            const fieldElement = this.createFormField(fieldData.name, fieldData.type, fieldData.placeholder);
            form.appendChild(fieldElement);
        });

        this.createButton("submit-book", form);
        const ctn=document.querySelector(".modal");
        ctn.innerHTML=""; // Clear previous content
        this.addCloseButton(ctn);
        ctn.appendChild(form);
        console.log("add book form created");
    }
    validateBook(book) {
        const errors = [];

        if (!book.title || book.title.trim().length < 2) {
            errors.push("Title must be at least 2 characters long.");
        }
        const validAuthors = book.authors.filter(a => a.trim() !== "");
        if (validAuthors.length === 0) {
            errors.push("At least one author is required.");
        }

        const pageCount = parseInt(book.pages);
        if (isNaN(pageCount) || pageCount <= 0) {
            errors.push("Pages must be a number greater than 0.");
        }
        const validGenres = book.genres.filter(g => g.trim() !== "");
        if (validGenres.length === 0) {
            errors.push("Please provide at least one genre.");
        }

        return {
            isValid: errors.length === 0,
            errors: errors
        };
    }
    generateToastErrors(validation){
        let errors="";
        if(!validation.isValid){
                for(let error of validation.errors){
                errors+=`${error}\n`;
                }  
        }
        return errors;
    }
    createFormField(name, type = "text", placeholder) {
        const label = document.createElement("label");
        label.setAttribute("for", `book-${name}-input`);
        label.textContent = name.charAt(0).toUpperCase() + name.slice(1)+": ";

        const field = document.createElement("input");
        field.setAttribute("type", type);
        field.setAttribute("name", name);
        field.setAttribute("id", `book-${name}-input`);
        field.placeholder = placeholder || ""; 

        const fieldsContainer = document.createElement("div");
        fieldsContainer.classList.add("book-field-container");
        fieldsContainer.append(label, field);
        return fieldsContainer;
    }

    createButton(name, parent) {
        const btn = document.createElement("button");
        btn.classList.add(name);
        btn.textContent = name.replace("-", " ");
        btn.type = "submit";
        parent.appendChild(btn);
        return btn;
    }

    addBookButton(){
         const addButton = document.createElement("button");
        addButton.classList.add("add-book-button");
        addButton.textContent = "Add New Book";
        document.querySelector("body").appendChild(addButton);
        console.log("add book button, added");
    }
    addSearchPanel(){
        const search=this.createFormField("search","text","gifted hands, ben carson")
        const searchBtn=this.createButton("find-books",search);
        document.querySelector("body").appendChild(search);
        console.log("search panel, added");
    }
    addContainer(){
        const containerDiv = document.createElement('div');
        containerDiv.className = 'container';
        document.querySelector("body").appendChild(containerDiv);
        console.log("container added");
    }
    addCloseButton(parent){
        const closeBtn = document.createElement("div");
        closeBtn.className = "close-button";    
        closeBtn.textContent = "X";
        parent.appendChild(closeBtn);
        console.log("close button added");
    }
    addModal(){
        const modalDiv = document.createElement('div');
        modalDiv.className = 'modal';
        this.addCloseButton(modalDiv);
        document.querySelector("body").appendChild(modalDiv);
        console.log("modal added");

    }
    toggleModalVisibility(){
        const ctn=document.querySelector(".container");
       const modal= document.querySelector(".modal")
       modal.classList.toggle("hide");
       modal.classList.contains("hide")? this.clearModal(): ctn.innerHTML="";
       console.log("modal visibility toggled");
    }
    clearModal(){
        const modal=document.querySelector(".modal");
        modal.innerHTML=""; // Clear previous content
        this.addCloseButton(modal);
        console.log("modal content cleared");
    }
     createToastNotification() {
        const toast = document.createElement("div");
        toast.classList.add("toast-notification,hide");
        const ctn=document.querySelector(".container");
        ctn.appendChild(toast);
        console.log("toast notification created");
    }
    displayNotification(message, type = "success", duration = 3000) {
        console.log(`Notification: ${message}`);

    const toast = document.querySelector(".toast-notification");
    toast.classList.add("toast");
    toast.classList.add(`toast-${type}`);
    console.log(toast);
    
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">${this._getIcon(type)}</span>
            <span class="toast-message">${message}</span>
        </div>
    `;
    requestAnimationFrame(() => toast.classList.add("visible"));
    setTimeout(() => {
        toast.classList.remove("visible");
        toast.addEventListener("transitionend", () => this.hideToast());
    }, duration);
}
hideToast(){

}
_getIcon(type) {
    const icons = {
        success: "✅",
        error: "❌",
        alert: "⚠️",
        info: "ℹ️"
    };
    return icons[type] || icons.info;
    }
}
