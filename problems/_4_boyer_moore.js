require("../jscript-runtime");

function boyerMoore(s, t) {
  var result = {
    indexes: [],
    count: 0,
  };
  t = t.split("");

  // Last position of each symbol in the target
  var symbols = {};
  for (var k = 0; k < t.length; k++) {
    symbols[t[k]] = k;
  }

  var m = t.length;
  var n = s.length;

  var start = 0;

  while (start < n - m + 1) {
    var sub = s.substr(start, m).split("");
    var flag = true;

    // Backward search
    for (var k = 0; k < m; k++) {
      var pos = m - k - 1;
      if (sub[pos] == t[pos]) {
        continue;
      }
      var badSymbol = sub[pos];
      if (symbols[badSymbol] !== undefined) {
        start += max(1, pos - symbols[badSymbol]);
      } else {
        // Symbol is not in the target: move the target past it
        start += pos + 1;
      }
      flag = false;
      break;
    }

    if (flag) {
      result.count++;
      result.indexes.length < 10 && result.indexes.push(start);
      start++;
    }
  }

  return result;
}

function max(a, b) {
  return a > b ? a : b;
}

function readText(filePath) {
  var fso = WSH.CreateObject("Scripting.FileSystemObject");
  var file = fso.OpenTextFile(filePath, 1);

  var text = file.ReadAll();
  file.Close();

  return text.replace(/\r\n|\r|\n/g, " ").toLowerCase();
}

function runBoyerMoore(text, target) {
  WSH.Echo("Boyer-Moore");
  var start = new Date();
  var result = boyerMoore(text, target);
  var end = new Date();
  WSH.Echo("A - indexes =", result.indexes);
  WSH.Echo("B - count =", result.count);
  WSH.Echo("D - time =", end - start);

  WSH.Echo();
  WSH.Echo();
  WSH.Echo();
}

part1 = readText("wap1.txt");
part2 = readText("wap2.txt");
part3 = readText("wap3.txt");
part4 = readText("wap4.txt");

// 1 (part 1 & target = "князь")
WSH.Echo("1");
runBoyerMoore(part1, "князь");

// 2 (parts 1, 2 & target = "князь")
WSH.Echo("2");
runBoyerMoore(part1 + part2, "князь");

// 3 (parts 1, 2, 3, 4 & target = "князь андрей")
WSH.Echo("3");
runBoyerMoore(part1 + part2 + part3 + part4, "князь андрей");

// 4 (parts 1, 2, 3, 4 & target = "князь андрей болконский")
WSH.Echo("4");
runBoyerMoore(part1 + part2 + part3 + part4, "князь андрей болконский");

// 5
var s = ""; // text to search in
for (var i = 0; i < 1000000; i++) {
  s += "a";
}

var t1 = ""; // string 1
for (var i = 0; i < 100; i++) {
  t1 += "a";
}
t1 += "b";

var t2 = "b"; // string 2
for (var i = 0; i < 100; i++) {
  t2 += "a";
}

// 5.1 (s = "a" * 1 000 000, target = t1 = "a" * 100 + "b")
WSH.Echo("5.1 (t1)");
runBoyerMoore(s, t1);

// 5.2 (s = "a" * 1 000 000, target = t2 = "b" + "a" * 100)
WSH.Echo("5.2 (t2)");
runBoyerMoore(s, t2);
