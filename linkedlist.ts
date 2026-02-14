class ListNode<T> {
    next?: ListNode<T>
    constructor(public value: T) {
    }
}

class LinkedList<T> {
    private root?: ListNode<T>;
    private tail?: ListNode<T>;
    private length: number = 0

    add(value: T) {
        let node = new ListNode<T>(value)
        if (!this.root || !this.tail) {
            this.root = node;
            this.tail = node
        } else {
            this.tail.next = node;
            this.tail = node
        }

        this.length++
    }

    getNumberOfElements() {
        return this.length
    }

    print() {
        let current = this.root;
        while (current) {
            console.log(current);
            current = current.next
        }
    }
}

let linkedList = new LinkedList<number>();
linkedList.add(5);
linkedList.add(-2);
linkedList.add(10)

console.log(linkedList.getNumberOfElements());

linkedList.print()
