import view from '../app-views/app-views-bridge/index.js';
import model from '../app-model/app-model-bridge/index.js';

const books=model.booksData;
const componentsClass=new view.DOMComponents();
const crudOperations=new model.CRUDOperations(books);
crudOperations.getFromLocalStorage();
const userEvents=new view.UserEvents(componentsClass,crudOperations); 

 class Controller {
    constructor(components,events,data,dataActions) {
        this.components=components;
        this.events=events;
        this.data=data;
        this.dataActions=dataActions;
    }
    initializeApp() {
        this.components.addSearchPanel();
        this.components. addContainer()
        this.components.addModal();
        this.components. toggleModalVisibility();
        this.components.createToastNotification();
        this.components.generateBooksGrid(this.data)
        this.components.addBookButton();
        this.events.addBookOnClick();
        this.events.respondToBookActionClicks(this.data);
        this.events.delegateModalEvents();
       // this.components.displayNotification("Welcome to the Library App!", "success", 5000);
    }
}

const appController=new Controller(componentsClass,userEvents,books,crudOperations);

export { appController};


