class Node {
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

class Linkedlist {
    constructor(){
        this.head = null;
        this.size = 0;
    }
    addToBegining(value){
        const newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }
    print(){
        if(!this.head) return;
        let newNode = this.head;
        let list = "";
        while(newNode){
            list += newNode.value + " -> ";
            newNode = newNode.next;
        }
        list += null;
        console.log(list);
    }
}

const list = new Linkedlist();
list.addToBegining(2);
list.addToBegining(3);
list.addToBegining(4);
list.print();
const k = 3;
console.log(removeKthNodeFromEnd(list.head, k));

function removeKthNodeFromEnd(head, k){
    if(!head || k<= 0) return head;
    let dummy = {
        next: head
    }
    let fast = dummy;
    let slow = dummy;
    for(let i=0;i<k;i++){
        fast = fast.next;
        if(!fast) return head;
    }
    while(fast.next){
        fast = fast.next;
        slow = slow.next;
    }
    slow.next = slow.next.next;

    return dummy.next;
}