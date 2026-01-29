class User {
    constructor(id,name) {
        this.id = id
        this.name=name
    }
    hasAccess() {
        return this.name === 'Alban'
    }
}

const users = [
    new User(1, 'Alban'),
    new User(2, 'Ardi')
]

function getUser(id) {
    return users.find(user => user.id === id)
}

function printUser(id){
    const user = getUser(id)
    let name = 'Guest'
    if (user != null&& user.name != null) name= user.name
    console.log('Hello'+ name)
    if(user != null && user.hasAccess != null && user.hasAccess()){
        console.log('You have Access')
    } else {
        console.log('You are not allowed here')
    }

}

printUser(1)
printUser(2)
printUser(3)

