//Building Pattern
class Book{
    constructor(title,author,pages) {
        this.title=title;
        this.author=author;
        this.pages=pages;
    }
    describe() {
        console.log(`${this.title} eshte nje liber nga ${this.author},dhe ka ${this.pages} faqe`)
    }
}

class BookBuilder {
    constructor() {
        this.title = 'Titulli i Librit';
        this.author = 'Autori i Panjohur';
        this.pages = 100;
    }
    setTitle(title) {
        this.title=title;
        return this;
    }
    setAuthor(author) {
        this.author=author;
        return this;
    }
    setPages(pages) {
        this.pages=pages;
        return this;
    }
    build() {
        return new Book(this.title, this.author, this.pages);
    }
}

const myBook = new BookBuilder ()
.setTitle('Mesimi i Programimit')
.setAuthor('Arti')
.setPages(150)
.build()

myBook.describe();