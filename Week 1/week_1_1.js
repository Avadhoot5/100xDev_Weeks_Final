// week 1.1

// 3 practice que - sum 1to 100, fibo series, pattern

function sumNum() {
    let ans = 0
    for (let i = 1; i <= 100; i++) {
        ans += i;
    }
    return ans;
}

// console.log(sumNum())

function altSum(n)  {
    return (n * (n+1))/2;
}

// console.log(altSum(100))

// recursive approach.

function fibo(n) {
    if (n < 2) return n
    return fibo(n-1) + fibo(n-2)
}

// console.log(fibo(6))

// Iterative approach

function fiboIter(n) {
    if (n < 2) return n
    let a = 0;
    let b = 1;
    for (let i = 2; i <= n; i++) {
        const temp = a + b;
        a = b;
        b = temp;
    }
    return b;
}

// console.log(fiboIter(6))

function fiboRec(n, memo={}) {
    if (n in memo) return memo[n];
    if (n == 0) return 0;
    if (n == 1) return 1;

    memo[n] = fiboRec(n-1,memo) + fiboRec(n-2, memo);
    return memo[n];
}

// console.log(fiboRec(6, {}))

// pattern creation star

function pattern(n) {
    let ans = '';
    for (let i = 0; i < n; i++) {
        for (let j = 0; j <= i; j++) {
            ans += '*';
        }
        ans += '\n';
    }
    return ans;
}

// console.log(pattern(5));

// async js - reading from a file

const fs = require('fs');

function callImpFunction(data) {
    console.log(data);
}

fs.readFile('read.txt', 'utf-8', (err, contents) => {
    if (err) console.log(err);
    callImpFunction(contents);
})

console.log('Hello world');
console.log('Bye world');




