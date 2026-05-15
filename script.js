let myLibrary = [];

function Book(id, bookName, description, readStatus) {
  // the constructor...
  this.id = id;
  this.bookName = bookName;
  this.description = description;
  this.readStatus = readStatus;
}

document.getElementById('form').addEventListener('submit', function(event) {
  event.preventDefault();
  addBookToLibrary();
});
function addBookToLibrary() {
  // take params, create a book then store it in the array

  const bookName = document.getElementById("bookName").value;
  const description = document.getElementById("description").value;
  const readStatus = document.getElementById("readStatus").checked;

  const newBook = new Book(crypto.randomUUID(), bookName, description, readStatus);

  myLibrary.push(newBook);
  showLibrary();  
}

function showLibrary()
{
  const container = document.getElementById('libraryContainer');
  container.innerHTML = "";
  for(let i = 0; i < myLibrary.length; i++)
  {
    const book = myLibrary[i];
    const content = `
          <div class="card" style="width: 18rem;">
            <div class="card-body">
                <h5 class="card-title">${book.bookName}</h5>
                <p class="card-text">${book.description}</p>
                <div class="form-group col-md-12">
                    <input type="checkbox" class="form-check-input" ${book.readStatus ? "checked" : ""}>
                    <label class="form-check-label" for="exampleCheck1">Read Status</label>
                    <button type="button" class="btn btn-danger" id="${book.id}" onclick="deleteBook('${book.id}')">Delete</button>
                </div>
            </div>
        </div>`
   container.innerHTML += content;
   console.log(myLibrary[i]);

  }

}

function deleteBook(idBook)
{
    myLibrary = myLibrary.filter(book => book.id !== idBook);
    showLibrary();  
}
