class ReadWriteData{
    constructor(dataArray){
        this.data=dataArray;
    }

    addBook(bookObject){
        this.data.push(bookObject);
        console.log("Book added:", bookObject);
    }
    removeBook(id) {
        // Filter creates a NEW array without the book that matches the ID
        this.data = this.data.filter(book => book.id !== id);
    }
   allBooks(){
           return this.data;
    }
    getBook(id){
           this.data.forEach(book => {
            if(book.id===id){
                return book;
            }  
        });
    }

   updateBookDetails(detailsObject) {
        this.data.forEach(book => {
            if (book.id === detailsObject.id) {
                for (let detail in detailsObject) {
                    if (Object.hasOwn(book, detail)) {
                        book[detail] = detailsObject[detail];
                    }
                }
            }
        });
    }
saveToLocalStorage(){
    localStorage.setItem("libraryBooks",JSON.stringify(this.data));
}
getFromLocalStorage(){
    const booksFromStorage=JSON.parse( localStorage.getItem("libraryBooks"));
    if(booksFromStorage){
        this.data=booksFromStorage;
    }

}
}

export default ReadWriteData;