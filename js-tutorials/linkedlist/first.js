class Node {
    constructor(value) {
        this.value = value;
        this.next = null;
    }
}
class LinkedList {
    constructor() {
        this.head = null;
        this.size = 0;
    }
    // get size
    getSize() {
        return this.size;
    }

    // adding a new node at the end
    append(value) {
        const newNode = new Node(value);
        if (!this.head) {
            this.head = newNode;
        } else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
        }
        this.size++;
    }
    // adding a new node at the beginning
    prepend(value) {
        const newNode = new Node(value);
        newNode.next = this.head;
        this.head = newNode;
        this.size++;
    }
    // removing a node by value
    remove(value) {
        if (!this.head) return;
        if (this.head.value === value) {
            if (!this.head.next) {
                this.head = null;
                return;
            } else {
                this.head = this.head.next;
                return;
            }
        }
        let current = this.head.next;
        let beforeCurrecnt = this.head;
        while (current) {
            if (current.value === value) {
                beforeCurrecnt.next = beforeCurrecnt.next.next;
                return;
            }
            current = current.next;
            beforeCurrecnt = beforeCurrecnt.next;
        }
    }
    // search for a node by value
    find(value) {
        if (!this.head) return;
        let current = this.head;
        while (current) {
            if (current.value === value) return true;
            current = current.next;
        }
        return false;
    }
    // print list
    print() {
        let current = this.head;
        let listValues = "";
        while (current) {
            listValues += current.value + " -> "
            current = current.next;
        }
        listValues += "null";
        console.log(listValues);
    }
}

const list = new LinkedList();
list.append(2);
list.append(3);
list.append(4);
list.prepend(1);
list.prepend(0);
list.remove(4);
list.print();
console.log(list.find(2));
