const output = document.querySelector("output");

document.querySelector("#add").onclick = () => {
  output.value = String(Number(output.value) + 1);
};

document.querySelector("#add-ten").onclick = () => {
  output.value = String(Number(output.value) + 10);
};

document.querySelector("#subtract").onclick = () => {
  output.value = String(Number(output.value) - 1);
};

document.querySelector("#subtract-ten").onclick = () => {
  output.value = String(Number(output.value) - 10);
};

document.querySelector("#reset").onclick = () => {
  output.value = "0";
};
