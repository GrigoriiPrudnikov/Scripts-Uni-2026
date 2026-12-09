require("../jscript-runtime");

var s = "aaaaaaaaaaaaaaaaaaaaaaaaasdefx";

function alphabet(s) {
  var res = new Array();
  var m = 0;
  for (var i = 0; i < s.length; i++) {
    var c = s.charAt(i);
    if (res[c]) {
      res[c]++;
    } else {
      res[c] = 1;
      m++;
    }
  }
  return [res, m];
}

function Node(name, frequency, left, right, used, code) {
  this.name = name;
  this.frequency = frequency;
  this.left = left;
  this.right = right;
  this.used = used;
  this.code = code;
}

function get2Least(a) {
  var minFrequency1 = 1000000,
    minFrequency2 = 1000000;
  var minIndex1 = -1,
    minIndex2 = -1;
  var n = a.length;

  for (var i = 0; i < n; i++) {
    if (a[i].used) {
      continue;
    }
    if (a[i].frequency < minFrequency2) {
      minIndex2 = i;
      minFrequency2 = a[i].frequency;
    }
    if (a[i].frequency < minFrequency1) {
      minIndex2 = minIndex1;
      minIndex1 = i;
      minFrequency2 = minFrequency1;
      minFrequency1 = a[i].frequency;
    }
  }

  return [minIndex1, minIndex2];
}

function setCodes(nodes, root, baseCode) {
  root.code = baseCode;

  if (root.left >= 0) {
    setCodes(nodes, nodes[root.left], baseCode + "0");
  }
  if (root.right >= 0) {
    setCodes(nodes, nodes[root.right], baseCode + "1");
  }
}

var n = s.length;
var [alph, alphLength] = alphabet(s);
var tree = new Array();
var codes = new Array();
var codesReverse = new Array();

for (var ch in alph) {
  var node = new Node(ch, alph[ch], -1, -1, false, "");
  tree.push(node);
}

while (tree[tree.length - 1].frequency < n) {
  var two = get2Least(tree);
  var minIndex1 = two[0];
  var minIndex2 = two[1];
  var node = new Node(
    tree[minIndex1].name + tree[minIndex2].name,
    tree[minIndex1].frequency + tree[minIndex2].frequency,
    minIndex1,
    minIndex2,
    false,
    "",
  );
  tree.push(node);
  tree[minIndex1].used = true;
  tree[minIndex2].used = true;
}

setCodes(tree, tree[tree.length - 1], "");

for (var i = 0; i < alphLength; i++) {
  node = tree[i];
  codes[node.name] = node.code;
  codesReverse[node.code] = node.name;
}

for (var ch in alph) {
  WSH.Echo(ch, alph[ch], "<" + codes[ch] + ">");
}

var result = "";
for (var i = 0; i < n; i++) {
  result += codes[s.charAt(i)];
}

WSH.Echo(result);

var j = 0,
  k = 1;

var r = result.length;
var decoded = "";

while (k <= r) {
  var piece = result.slice(j, k);
  if (codesReverse[piece]) {
    decoded += codesReverse[piece];
    j = k;
  }
  k++;
}

WSH.Echo(decoded);
