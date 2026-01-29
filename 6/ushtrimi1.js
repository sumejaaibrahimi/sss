class Car{
        #model;
        #speed;
        
        constructor(model, speed){
            this.#model = model;
            this.#speed = speed;
        }

        setModel(model){
            this.#model = model;
        }

        getModel(){
            return this.#model;
        }
        
        setSpeed(speed){
            if (speed >= 0){
                this.#speed = speed
            } else{
                console.log("Shpejtesia duhet te jete pozitive")
            }
        }
        getSpeed(){
            return this.#speed
        }
        }


       const vetura=new Car("Toyota",120);

console.log(vetura.getModel())
console.log(vetura.getSpeed())

vetura.setModel("Honda");
vetura.setSpeed(150);

console.log(vetura.getModel());
console.log(vetura.getSpeed());

vetura.setSpeed(-50);

const motorr=new motorcycles("RS",171);

console.log(motorr.getModel())
console.log(motorr.getSpeed())

motorr.setModel("Suzuki");
vetura.setSpeed(181);

console.log(motorr.getModel());
console.log(motorr.getSpeed());





