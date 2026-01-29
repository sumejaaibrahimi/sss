class Animals {
    constructor(name){
        this.name = name;
    }
    animalName(){
        return `${this.name}`;
    }
}
class Pets extends Animals{
    constructor(name){
        super(name);
        console.log(`Pet class is created`)
    }
}
class WildAnimals extends Animals{
    constructor(name, habitat){
        super(name);
        this.habitat = habitat;
        console.log(`WildAnimal class is created`);
    }
    getHabitat(){
        return `${this.name} lives in ${this.habitat}`
    }
}
const myPet = new Pets ('Cat');
console.log(myPet,animalName());
const lion = new WildAnimals('Lion', 'Savannah')
console.log(lion.animalName());
console.log(lion.getHabitat())