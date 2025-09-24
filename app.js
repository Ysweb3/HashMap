 class Node {//a node constructor
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {//the list resides here
    constructor() {
        this.head = null;
        this.tail = null;
    }

    append(data) {
        //new node created with "data" , next = null
        const newNode = new Node(data); 
        
        if (!this.head) {//if node is empty new node is created 
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;//tail is pointing to new node
            this.tail = newNode;//tail is moved to new node
        }
    }
    prepend(data){
        const newNode = new Node(data);
        if (!this.head) {//if node is empty new node is created 
            this.head = newNode;
            this.tail = newNode;
        }
        else{
            newNode.next = this.head;//the forward node is set to this head
            this.head = newNode;//the data is added before the current node
        
        }
    }
    size(){
        let current = this.head;//current is the first node of the list
        let index = 0;
        while(current){
           index++;
           current = current.next;
        }
         console.log(index)
    }
    headNode(){
        console.log(this.head.data);//just the first node if printed
    }
    tailNode(){
        let current = this.head;
        let tail;
        while(current){//iterates over all the nodes and gets to the last one
            tail = current.data;
            current = current.next;
        }
        console.log(tail)
    }
    at(index){
       let current = this.head; //the 1st node 
       for(let i = 0; i < index; i++){//simple for loop to get the node on the index given
            current = current.next;
        }
         console.log(current.data);
    }
    pop(){
        let current = this.head;//the 1st node 
        while(current.next !== this.tail){
            current = current.next;//gets to the next node
        }
        const data = this.tail.data;
        current.next = null;
        this.tail = current;
    }
    contains(value){
        let current = this.head;//the 1st node
        while(current){
            if(current.data == value){
                return true;
            }
            current = current.next;
        }
        return false;
    }
    find(value){
        let current = this.head;//the 1st node
        let index = 0;
        while(current){
            if(current.data == value){
                return index;
            }
            current = current.next;
            index++;
        }
        return null;
    }
    toString(){
        let current = this.head;//the 1st node
        let data ="";
        while(current){
            data += "("+current.data+")" + "->";
            current = current.next;//gets to the next node
        }
        console.log(data)
    }
    printList(){
        let current = this.head;//the 1st node
        while(current){
            console.log(current);
            current = current.next;//gets to the next node
        }
    }
}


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
      if (hash < 0 || hash >= this.buckets.length) {
        throw new Error("Trying to access index out of bounds");
        }
      if(!this.bukets[hashCode]){
      this.bukets[hashCode] = new LinkedList;
      }

       const list = this.bukets[hashCode];
       const index = list.find(key);

       if(index !== null){
          list.append(key,value);
          this.size++;
          return null;
       }
       else{
        const oldvalue = list.at(index).value;
        list.at(index).value = value;
        return oldvalue;
        
       }
      
      

  }

  }
    const a = new HashMap();

    console.log(a.hash("#$erthki"));
 
 
 
  