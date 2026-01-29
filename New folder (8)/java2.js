class Movie{
    constructor(title,author,characters) {
        this.title=title;
        this.author=author;
        this.characters=characters;
    }
    describe() {
        console.log(`${this.title} eshte nje film nga ${this.author},dhe ka karaktere te ${this.characters} `)
    }
}

class MovieBuilder {
    constructor() {
        this.title = 'Titulli i Filmit';
        this.author = 'Autori i Filmit';
        this.characters ='Karakteret e Filmit';
    }
    setTitle(title) {
        this.title=title;
        return this;
    }
    setAuthor(author) {
        this.author=author;
        return this;
    }
    setCharacters(characters) {
        this.characters=characters;
        return this;
    }
    build() {
        return new Movie(this.title, this.author, this.characters);
    }
}

const myMovie = new MovieBuilder ()
.setTitle('Filmi Komedia')
.setAuthor('Sumeja')
.setCharacters('Nxenesit e Gjimazit')
.build()

myMovie.describe();