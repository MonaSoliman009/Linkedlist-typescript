var ListNode = /** @class */ (function () {
    function ListNode(value) {
        this.value = value;
    }
    return ListNode;
}());
var LinkedList = /** @class */ (function () {
    function LinkedList() {
        this.length = 0;
    }
    LinkedList.prototype.add = function (value) {
        var node = new ListNode(value);
        if (!this.root || !this.tail) {
            this.root = node;
            this.tail = node;
        }
        else {
            this.tail.next = node;
            this.tail = node;
        }
        this.length++;
    };
    LinkedList.prototype.getNumberOfElements = function () {
        return this.length;
    };
    LinkedList.prototype.print = function () {
        var current = this.root;
        while (current) {
            console.log(current);
            current = current.next;
        }
    };
    return LinkedList;
}());
var linkedList = new LinkedList();
linkedList.add(5);
linkedList.add(-2);
linkedList.add(10);
console.log(linkedList.getNumberOfElements());
linkedList.print();
