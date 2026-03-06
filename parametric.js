
/*
using System;

class Programa {
    public static voin Main (string[] args) {
        console.WriteLine ("Hello World");

        Program program = new Program();
        console.WriteLine(program.CountItems(3030303030));
        console.WriteLine(program.CountItems("Hola mundo"));

        var stack = new Stack<String>();
        var stack2 = new Stack<int>();

        console.WriteLine(program.Sum(10, 20));
        console.WriteLine(program.Sum(10, 20, 30));
    }

    // Overloading
    public int CountItems(int x) {
        retrun x.ToString().Length;
    }

    public int CountItems(string x) {
        retrun x.Length;
    }

    public int CountItems(int x, int y) {
        retrun x.Sum(x, y, 0);
    }

    public int Sum(int x, int y, int z) {
        retrun x + y + z;
    }
}

public class Stack<T>
{
    private T[] items
    public void Push() {}
}
*/

function Stack() {
    this.items = []

    this.push = function(item) {
        this.items.push(item)
    }
}

const stack = new Stack()
stack.push('asdasdas')

const stack2 = new Stack()
stack2.push(1000)

console.log(stack)
console.log(stack2)
