class nxenesat{
    constructor(emri,mbiemri,mosha,klasa,numri_ne_ditar,nota1,nota2,nota3){
        this.emri=emri
        this.mbiemri=mbiemri
        this.mosha=mosha
        this.klasa=klasa
        this.numri_ne_ditar=numri_ne_ditar
        this.nota1=nota1
        this.nota2=nota2
        this.nota3=nota3

    }
     mesatarja_notave() {
    return (this.nota1 + this.nota2 + this.nota3) / 3;
  }

    }

let nxenesi1=new nxenesat("Drin","Mustafa",16,11,10,5,4,5)
let nxenesi2=new nxenesat("Sumeja","Ibrahimi",16,11,23,5,4,3)
let nxenesi3=new nxenesat("Nart","Sefaja",13,8,11,4,3,2)
let nxenesi4=new nxenesat("Faris","Krasniqi",18,12,12,3,3,2)

console.log("Mesatarja e Drinit",nxenesi1.mesatarja_notave())
console.log("Mesatarja e Sumejes",nxenesi2.mesatarja_notave())
console.log("Mesatarja e Nartit",nxenesi3.mesatarja_notave())
console.log("Mesatarja e Farisit",nxenesi4.mesatarja_notave())

