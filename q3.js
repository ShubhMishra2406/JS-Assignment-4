var N = parseInt(prompt("Enter N:"));
var K = parseInt(prompt("Enter K:"));

function isPalindrome(n) {
    var s = "" + n;
    var rev = "";

    for (var i = s.length - 1; i >= 0; i--) {
        rev = rev + s.charAt(i);
    }

    return s == rev;
}

var answer = -1;

for (var X = 0; X <= 100000; X++) {
    var num = N + X;

    if (num % K == 0 && isPalindrome(num)) {
        answer = X;
        break;
    }
}

alert(answer);