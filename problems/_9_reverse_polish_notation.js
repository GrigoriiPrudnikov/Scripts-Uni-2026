// починил: незакрытая скобка, деление на ноль, стэк теперь массив, а не строка
require("../jscript-runtime");

var vars = new Array();
var priorities = new Array();
priorities["("] = 0;
priorities[")"] = 0;
priorities["+"] = 1;
priorities["-"] = 1;
priorities["*"] = 2;
priorities["/"] = 2;
priorities["^"] = 3;

function opertaion(ch) {
  for (op in priorities) {
    if (op == ch) return true;
  }
  return false;
}

var fso = new ActiveXObject("Scripting.FileSystemObject");

var scriptDir = fso.GetParentFolderName(WScript.ScriptFullName);
var filePath = fso.BuildPath(scriptDir, "test");

var file = fso.OpenTextFile(filePath, 1);

while (!file.AtEndOfStream) {
  var line = file.ReadLine();
  var splitted = line.split(" ");
  if (splitted.length != 2) {
    WSH.Echo("Error: invalid variable set");
  }
  var variable = splitted[0];
  var value = +splitted[1];
  vars[variable] = value;
}

file.Close();

for (var v in vars) {
  WSH.Echo(v, "=", vars[v]);
}

var stack = new Array();
var result = "";

WScript.Echo("Enter equation");
s = WScript.StdIn.ReadLine().replaceAll(" ", "");

for (var i = 0; i < s.length; i++) {
  var ch = s[i];

  if (opertaion(ch)) {
    if (stack.length == 0) stack.push(ch);
    else if (ch == ")") {
      while (stack.length > 0 && stack[stack.length - 1] != "(") {
        result += stack.pop();
      }
      if (stack.length == 0) {
        WSH.Echo("Error: invalid equation");
        WScript.Quit();
        break;
      } else {
        stack.pop();
      }
    } else if (
      priorities[ch] > priorities[stack[stack.length - 1]] ||
      ch == "("
    ) {
      stack.push(ch);
    } else {
      while (
        stack.length > 0 &&
        priorities[ch] <= priorities[stack[stack.length - 1]]
      ) {
        result += stack.pop();
      }
      stack.push(ch);
    }

    continue;
  }

  result += ch;
}

while (stack.length > 0) {
  r = stack.pop();
  if (r == "(") {
    WSH.Echo("Error: invalid equation");
    WSH.Quit();
  }
  result += r;
}

WSH.Echo(result);

var stack = Array();
for (var i = 0; i < result.length; i++) {
  var ch = result[i];

  if (opertaion(ch)) {
    var b = stack.pop();
    var a = stack.pop();
    var res = 0;
    switch (ch) {
      case "+":
        res = a + b;
        break;
      case "-":
        res = a - b;
        break;
      case "*":
        res = a * b;
        break;
      case "/":
        if (b == 0) {
          WSH.Echo("Error: invalid equation");
          WSH.Quit();
        }
        res = a / b;
        break;
      case "^":
        res = Math.pow(a, b);
        break;
    }
    stack.push(res);
  } else {
    stack.push(vars[ch]);
  }
}

WScript.Echo(stack[0]);
