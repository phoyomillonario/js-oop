// Polymorphism

// handle multiple data types uniformly

// Overloading

/*
public int CountItems(int x)
{
    return x.ToString().Length;
}

public int CountItems(string x)
{
    return x.Length;
}
    */

// C# Example - Different Types in Arguments

/*
using System;

class Programa {
    public static voin Main (string[] args) {
        console.WriteLine ("Hello World");

        Program program = new Program();
        console.WriteLine(program.CountItems(3030303030));
        console.WriteLine(program.CountItems("Hola mundo"));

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
    */



function countItems(x) {
    return x.toString().length
}

console.log(countItems(10000))
console.log(countItems("Hola mundo"))

function sum(x = 0, y = 0, z = 0) {
    return x + y + z
}

console.log(sum(10, 20))
console.log(sum(10, 20, 30))
