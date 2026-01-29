class Animals{
    constructor(name){
        this.name=name;
    }

animalName(){
    return`${this.name}`;
}

}
class Pets extends Animals{
    constructor(name){
        super (name);
        console.log(`Pet class is created`)

    } 
    
}