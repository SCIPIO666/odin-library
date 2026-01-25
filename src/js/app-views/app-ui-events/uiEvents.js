export default class UiEvents{
    constructor(uiComponents,crudOperations){
        this.uiComponents=uiComponents;
        this.crudOperations=crudOperations;
    }

    toggleReadStatus(id){
        //

    }
    addBookOnClick(){
        const addBookBtn=document.querySelector(".add-book-button");
        addBookBtn.addEventListener("click",(e)=>{
            e.preventDefault();
            this.uiComponents.toggleModalVisibility();
            this.uiComponents.createAddBookForm();
        });
    }
    respondToBookActionClicks(books){
        const actions=document.querySelectorAll(".action");
        actions.forEach(action=>{
            action.addEventListener("click",(e)=>{
                e.preventDefault();
              const id=action.closest(".book-card").id;
                if(action.classList.contains("delete")){
                    this.crudOperations.removeBook(id);
                    const book=document.getElementById(id);
                    book.remove();
                    this.crudOperations.saveToLocalStorage();
                    this.crudOperations.getFromLocalStorage();
                    this.uiComponents.displayNotification(`Book deleted successfully.`, "success", 3000);
                    console.log(`Deleted book with ID: ${id}`);
                }else if(action.classList.contains("mark-as-read")){
                    this.toggleReadStatus(id);
                }else if(action.classList.contains("edit")){
                    this.editBookOnClick(books,id);
                }else{
                    return;
                }
                
            });
        });
    }
    editBookOnClick(books,id){
        const bookToEdit=books.find(book=>book.id===id);
        console.log(bookToEdit,"book details to edit",id);
            this.uiComponents.toggleModalVisibility();
            this.uiComponents.createAddBookForm();
       const DomFormFields={
            title:  document.getElementById(`book-title-input`),
            authors: document.getElementById(`book-authors-input`),
            pages: document.getElementById(`book-pages-input`),
            genres: document.getElementById(`book-genres-input`)
       } 
       for(let field in DomFormFields){
        if(Object.hasOwn(bookToEdit,field)){
            DomFormFields[field].value=bookToEdit[field];
        }
       }
       const submitBtn=document.querySelector(".submit-book");
       submitBtn.textContent="Save Changes";
       //add edit id
       const modal=document.querySelector(".modal");
       modal.dataset.editId=id;


    }
    searchBook(title="",author=""){
        this.crudOperations.saveToLocalStorage();
        this.crudOperations.getFromLocalStorage();
    }
   delegateModalEvents(){
            const modal = document.querySelector(".modal");

            modal.addEventListener("click", (e) => {
            const closeBtn = e.target.closest(".close-button");
            const saveButton = e.target.closest(".submit-book");

            // Save Button
            if (saveButton) {
                e.preventDefault();
                if (saveButton.textContent === "submit book") {
                  const bookObject=this.uiComponents.generateBookObject();
                 const saveBook= this.validateBook(bookObject);
                    if(saveBook==="stop") return;
                    //add to storage       
                    this.crudOperations.addBook(bookObject);
                    this.uiComponents.toggleModalVisibility();
                    this.crudOperations.saveToLocalStorage();
                    this.crudOperations.getFromLocalStorage();
                    this.uiComponents.generateBooksGrid(this.crudOperations. allBooks()) ;

                } else if (saveButton.textContent === "Save Changes") { 
                    //validate
                    const updatedBookObject=this.uiComponents.generateUpdateBookObject();
                     const id=modal.dataset.editId;
                    const saveBook= this.validateBook(updatedBookObject);
                    if(saveBook==="stop") return;
                    //update in storage
                     this.crudOperations.updateBookDetails(updatedBookObject) ;
                    this.crudOperations.saveToLocalStorage();
                    this.crudOperations.getFromLocalStorage();
                     

                     //update the dom        
                    const newBookObject=this.crudOperations.getBook(id);
                    console.log(newBookObject)
                    //  this.uiComponents.addNewBookToGrid(newBookObject)
                     this.uiComponents.toggleModalVisibility();
                    modal.dataset.editId=""
                    this.uiComponents.generateBooksGrid(this.crudOperations. allBooks()) ;
                }

            } 
            
            //  Close Button
            else if (closeBtn) {
                 e.preventDefault();
                 const books=this.crudOperations. allBooks();  
                this.uiComponents.toggleModalVisibility();
                this.uiComponents.generateBooksGrid(books) ;
            }
        });
   }
   validateBook(bookObject){
            const validation=this.uiComponents.validateBook(bookObject);
            const toastErrors=this.uiComponents.generateToastErrors(validation);
            if(toastErrors.length>0){
                this.uiComponents.displayNotification(toastErrors.errors,"error",7000);
                return "stop";
            }
        return "proceed";
    }
}