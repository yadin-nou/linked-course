const first = <T>(lists: T[]): T[] => {
  return lists;
};

console.log(first<string>(["A", "B"]));

//Interface and type

interface ApiResponse<T> {
  status: string;
  message: string;
  payload: T;
}

type Box<T> = { value: T };

type Contact = {
  id: number;
  name: string;
};

const data: Contact[] = [
  {
    id: 101,
    name: "yadin",
  },
];
//const res:ApiResponse<Contact[]>={}
//OR because inside the breaket <must be type, not value>, payload: must put value
const res: ApiResponse<typeof data> = {
  status: "success",
  message: "connected",
  payload: data,
};
const B: Box<number> = { value: 5 };
console.log(res);

//Class

class Stack<T> {
  private items: T[] = [];

  public pushAsingleData(item: T) {
    this.items.push(item);
  }
  public pushManyData(lists: T[]) {
    this.items.push(...lists);
  }
  public pop(): T | undefined {
    return this.items.pop();
  }
  public getData(): T[] {
    return this.items;
  }
}

const st = new Stack<number>();
[1, 2, 3, 4].forEach((dt) => st.pushAsingleData(dt));
st.pushManyData([5, 4, 6, 7]);
console.table(st.getData());

console.table(st.pop());

/* Two or more placeholdrs */

const pair = <A, B>(a: A, b: B): [A, B] => {
  return [a, b];
};

console.table(pair<number, string>(111, "srey"));

/* Default Type */

interface Result<T = unknown> {
  data: T;
}
const a: Result = { data: "anything" };
const b: Result<number> = { data: 3 };
