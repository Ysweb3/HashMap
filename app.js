 class HashMap{
    loadfactor = 0.75;
    capacity;
    bukets;
    size = 0;

    constructor(capacity = 16){
      this.capacity = capacity;
      this.bukets = new Array(this.capacity); 
    }
  hash(key) {//basic hashing using charCodeAt
    let hashCode = 0;
      
    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i) % this.capacity;
    }

    return hashCode;
  } 
  set(key, value){
      let hashCode = this.hash(key);
      

  }

  }
    const a = new HashMap();

    console.log(a.hash("apple"));
 
 
 
  