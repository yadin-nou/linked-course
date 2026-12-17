"use strict";
const first = (lists) => {
    return lists;
};
console.log(first(["A", "B"]));
const data = [
    {
        id: 101,
        name: "yadin",
    },
];
//const res:ApiResponse<Contact[]>={}
//OR because inside the breaket <must be type, not value>, payload: must put value
const res = {
    status: "success",
    message: "connected",
    payload: data,
};
const B = { value: 5 };
console.log(res);
//Class
class Stack {
    constructor() {
        this.items = [];
    }
    pushAsingleData(item) {
        this.items.push(item);
    }
    pushManyData(lists) {
        this.items.push(...lists);
    }
    pop() {
        return this.items.pop();
    }
    getData() {
        return this.items;
    }
}
const st = new Stack();
[1, 2, 3, 4].forEach((dt) => st.pushAsingleData(dt));
st.pushManyData([5, 4, 6, 7]);
console.table(st.getData());
console.table(st.pop());
/* Two or more placeholdrs */
const pair = (a, b) => {
    return [a, b];
};
console.table(pair(111, "srey"));
const a = { data: "anything" };
const b = { data: 3 };
