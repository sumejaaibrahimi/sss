class Makinat {
    constructor(brend, lloji, ngjyra){
        this.brend = brend;
        this.lloji=lloji;
        this.ngjyra=ngjyra;
    }
    detajet(){
        return `${this.brend} ${this.lloji} ${this.ngjyra}`;
    }
}
class Makinatelektrike extends Makinat{
    constructor(brend, lloji, ngjyra,bateria){
        super(brend, lloji, ngjyra);
       this.bateria=bateria
    }
    mbush(){
        return`Makina e llojit: ${this.lloji} eshte e mbushur me bateri: ${this.bateria} %`

    }
}
class Makinatsportive extends Makinat{
    constructor(brend, lloji, ngjyra,shpejtsiamaksimale,ps){
        super(brend, lloji, ngjyra);
        this.shpejtsiamaksimale = shpejtsiamaksimale;
        this.ps=ps ;
    }
    garo(){
        return `Makina e brendit:${this.brend}, ka shpejtsi maksimale: ${this.shpejtsiamaksimale}, dhe kuaj fuqi: ${this.ps}ps`
    }
}
let makina1=new Makinatelektrike("Tesla","Tesla1","E Bardhe",100)
console.log(makina1.mbush())
let makina2=new Makinatelektrike("Tesla2","Tesla2","E KUqe",50)
console.log(makina2.mbush())

let makina3=new Makinatsportive("BMW","X5","E kalter",320,250)
console.log(makina3.garo())