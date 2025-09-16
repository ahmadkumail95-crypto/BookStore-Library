/*var title=document.getElementsByClassName('title');

console.log(Array.isArray(title));
console.log(Array.isArray(Array.from(title)));

Array.from(title).forEach(function(item){
    //nsole.log(item);
})

var wrap = document.querySelector('#book-list li:nth-child(2) .name');
//nsole.log(wrap);

var books = document.querySelectorAll('#book-list li .name');
//nsole.log(books);

Array.from(books).forEach(function(book){

    book.textContent+='(title)';
});

//const bookList=document.querySelector('#book-list');
//okList.innerHTML='<h2> The Heading is added</h2>';
//bookList.innerHTML +=  '<p> Vow nice </p>';   

const banner = document.querySelector('#page-banner');

console.log('page-banner node type is:' , banner.nodeType);
console.log('page-banner node type is:' , banner.nodeName);

console.log('page-banner has child nodes:' , banner.hasChildNodes());


const clonedBanner = banner.cloneNode(false) ;
console.log(clonedBanner);


// Traverse Nodes

//const bookList=document.querySelector('#book-list');
console.log('the parent node is:' , bookList.parentNode);
console.log('the parent element is:', bookList.parentElement.parentElement);

console.log(bookList.childNodes);
console.log(bookList.children); 

//Traverse between siblings

const bookList=document.querySelector('#book-list');
console.log('book list next sibling is:', bookList.nextSibling);
console.log('book list next Element sibling is:', bookList.nextElementSibling);

console.log('book list previous sibling is:', bookList.previousElementSibling);
console.log('book list previous sibling is:', bookList.previousSibling);

bookList.previousElementSibling.querySelector('p').innerHTML += 
'<br> Too cool for everyone!'



var btns = document.querySelectorAll('#book-list .delete');
Array.from(btns).forEach(function(btn) {

    btn.addEventListener('click', function(e){
        
      //  const li = e.target.parentElement;
        li.parentNode.removeChild(li)
    });
});

// prevent event

const link = document.querySelector('#page-banner a');

link.addEventListener('click', function(e){

    e.preventDefault();
    console.log ('navigation to', e.target.textContent,'was prevented');
    
})

// event bubbling */

const list = document.querySelector('#book-list ul');
list.addEventListener('click',function(e){

    if(e.target.className == "delete" ){
        const li = e.target.parentElement;
        list.removeChild(li);
    }
})

// add booklist with forms

const addForm  = document.forms['add-book'];
addForm.addEventListener('submit', function(e){
    e.preventDefault();
    const value  = addForm.querySelector('input[type = "text"]').value;
   

});

   /* // create Element

    const li  = document.createElement('li');
    const bookName  = document.createElement('span');
    const deleteBtn  = document.createElement('span');

    // add content
    deleteBtn.textContent  = 'delete';
    bookName.textContent  = value;

    // add class
    bookName.classList.add('name');
    deleteBtn.classList.add('delete');

    //append to dom

    li.appendChild(bookName);
    li.appendChild(deleteBtn);
    list.appendChild(li); // for ul as we have already created cons list above




});*/

// hide books



const hideBox  = document.querySelector('#hide');

hideBox.addEventListener('change', function(e) {
    if (hideBox.checked) {
        list.style.display = "none";   // hide the list
    } else {
        list.style.display = "block";  // show the list again
    }
});

///////// filter books

const searchBar = document.forms['search-books'].querySelector('input');
searchBar.addEventListener('keyup',function(e){
    const term = e.target.value.toLowerCase();
    const books = list.getElementsByTagName('li');
    Array.from(books).forEach(function(book){
        const title =book.firstElementChild.textContent;
        if(title.toLowerCase().indexOf(term)!=-1){
            book.style.display = 'block';

        } else {
            book.style.display = 'none'; 
        }
    })
});

// tabbed content

const tabs = document.querySelector('.tabs');
const panels =  document.querySelectorAll('.panel');
tabs.addEventListener ('click',function(e){

if(e.target.tagName == "LI"){

    const  targetPanel = document.querySelector(e.target.dataset.target);
    panels.forEach(function(panel){
        if(panel == targetPanel){
            panel.classList.add('active');

    }else
        {
        panel.classList.remove('active');
    }

})
}
}) ;
