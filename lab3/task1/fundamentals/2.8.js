let a = 1, b = 1;
let c = ++a;
let d = b++; 
// c = 2, d = 1, a = 2, b = 2

let aa = 2;
let x = 1 + (aa *= 2);
// x = 5, aa = 4

"" + 1 + 0      // "10"
"" - 1 + 0      // -1
true + false    // 1
6 / "3"         // 2
"2" * "3"       // 6
4 + 5 + "px"    // "9px"
"$" + 4 + 5     // "$45"
"4" - 2         // 2
"  -9  " + 5    // "  -9  5"
"  -9  " - 5    // -14
null + 1        // 1
undefined + 1   // NaN
" \t \n" - 2    // -2

let aaa = +prompt("First number?", 1);
let bbb = +prompt("Second number?", 2);

alert(aaa + bbb); // 3