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

var stack = "";
var result = "";

WScript.Echo("Enter equation");
s = WScript.StdIn.ReadLine().replaceAll(" ", "");

for (var i = 0; i < s.length; i++) {
  var ch = s[i];

  if (opertaion(ch)) {
    if (stack == "") stack += ch;
    else if (ch == ")") {
      while (stack != "" && stack[stack.length - 1] != "(") {
        result += stack[stack.length - 1];
        stack = stack.substring(0, stack.length - 1);
      }
      if (stack == "") {
        WSH.Echo("Error: invalid equation");
        WScript.Quit();
        break;
      } else {
        stack = stack.substring(0, stack.length - 1);
      }
    } else if (
      priorities[ch] > priorities[stack[stack.length - 1]] ||
      ch == "("
    ) {
      stack += ch;
    } else {
      while (
        stack != "" &&
        priorities[ch] <= priorities[stack[stack.length - 1]]
      ) {
        result += stack[stack.length - 1];
        stack = stack.substring(0, stack.length - 1);
      }
      stack += ch;
    }

    continue;
  }

  result += ch;
}

while (stack != "") {
  result += stack[stack.length - 1];
  stack = stack.substring(0, stack.length - 1);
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
