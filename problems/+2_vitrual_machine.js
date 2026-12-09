require("../jscript-runtime");

var path = WScript.Arguments.Item(0);
if (!path) {
  WSH.Echo("Error: no path");
  WScript.Quit(1);
}

var shell = new ActiveXObject("WScript.Shell");
var cwd = shell.CurrentDirectory;
path = cwd + "/" + path;

var fso = new ActiveXObject("Scripting.FileSystemObject");
var text_prog = fso.OpenTextFile(path);
var s = "";

while (!text_prog.AtEndOfStream) {
  s += text_prog.ReadLine() + " ";
}
text_prog.Close();
s = s.trim() + " exit";
var mem = s.split(/\s+/);
var ip = 0;
var vars = {};
var gotos = {};
for (var i = 0; i < mem.length; i++) {
  if (mem[i].charAt(0) == ":" && mem[i - 1] != "goto") gotos[mem[i]] = i;
}

// checks if given value is a variable
function val(x) {
  if (x && typeof x == "string" && x in vars) return vars[x];
  return Number(x);
}

var stop = false;
while (!stop && ip < mem.length) {
  switch (mem[ip]) {
    case "exit":
      stop = true;
      break;
    case "input":
      if (!isNaN(Number(mem[ip + 1]))) {
        WSH.Echo("Error: number cannot be used as a variable name");
        stop = true;
        break;
      }
      WSH.Echo("input:");
      var num = Number(WScript.StdIn.ReadLine());
      if (isNaN(num)) {
        WSH.Echo("Invalid input");
        stop = true;
      }
      vars[mem[ip + 1]] = num;
      ip += 2;
      break;
    case "print":
      WSH.Echo(val(mem[ip + 1]));
      ip += 2;
      break;
    case "goto":
      if (!(mem[ip + 1] in gotos)) {
        WSH.Echo("Error: unknown label " + mem[ip + 1] + " at " + ip);
        stop = true;
        break;
      }
      ip = gotos[mem[ip + 1]];
      break;
    case "swap":
      var t = vars[mem[ip + 1]];
      vars[mem[ip + 1]] = vars[mem[ip + 2]];
      vars[mem[ip + 2]] = t;
      ip += 3;
      break;
    case "set":
      var dst = mem[ip + 1];
      switch (mem[ip + 2]) {
        case "abs":
          vars[dst] = Math.abs(val(mem[ip + 3]));
          ip += 4;
          break;
        case "add":
          vars[dst] = val(mem[ip + 3]) + val(mem[ip + 4]);
          ip += 5;
          break;
        case "sub":
          vars[dst] = val(mem[ip + 3]) - val(mem[ip + 4]);
          ip += 5;
          break;
        case "mult":
          vars[dst] = val(mem[ip + 3]) * val(mem[ip + 4]);
          ip += 5;
          break;
        case "modulo":
          vars[dst] = val(mem[ip + 3]) % val(mem[ip + 4]);
          ip += 5;
          break;
        case "equal":
          vars[dst] = val(mem[ip + 3]) == val(mem[ip + 4]) ? 1 : 0;
          ip += 5;
          break;
        default:
          vars[dst] = val(mem[ip + 2]);
          ip += 3;
          break;
      }
      break;
    case "if":
      var c = mem[ip + 1];
      c = val(c);
      c = String(c);
      if (c != "0" && c != "1") {
        WSH.Echo("Error: if expects 0 or 1, got " + c + " at " + ip);
        stop = true;
        break;
      }
      if (c == "1") {
        ip += 2;
        break;
      }
      var depth = 1;
      var j = ip + 2;
      while (j < mem.length && depth > 0) {
        if (mem[j] == "if") depth++;
        else if (mem[j] == "end") depth--;
        j++;
      }
      if (depth > 0) {
        WSH.Echo("Error: if without end at " + ip);
        stop = true;
        break;
      }
      ip = j;
      break;
    case "end":
      ip += 1;
      break;
    default:
      if (mem[ip].charAt(0) == ":") {
        ip += 1;
        break;
      }
      WSH.Echo("Error: unknown command " + mem[ip] + " " + ip);
      for (var i = 0; i < mem.length; i++) {
        WSH.Echo(i, mem[i]);
      }
      stop = true;
      break;
  }
}
