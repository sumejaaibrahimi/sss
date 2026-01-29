class motorcycles{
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

const motorr= new motorcycles("RS",171);

console.log(motorr.getModel())
console.log(motorr.getSpeed())

motorr.setModel("Suzuki");
motorr.setSpeed(181);

console.log(motorr.getModel());
console.log(motorr.getSpeed());

motorr.setSpeed(-50);


