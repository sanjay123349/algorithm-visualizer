let array = [];
let isSorting = false;
let stopSorting = false;

const container = document.getElementById("array-container");

const generateBtn = document.getElementById("generate");
const sizeSlider = document.getElementById("size");
const speedSlider = document.getElementById("speed");

const algoName = document.getElementById("algo-name");
const timeText = document.getElementById("time");
const spaceText = document.getElementById("space");
const stableText = document.getElementById("stable");

function sleep(ms){
  return new Promise(resolve => setTimeout(resolve, ms));
}

function swap(arr, i, j){
  let temp = arr[i];
  arr[i] = arr[j];
  arr[j] = temp;
}

function disableControls(){

  isSorting = true;

  document.querySelectorAll("button").forEach(btn=>{

    if(btn.id !== "stop"){
      btn.disabled = true;
      btn.style.opacity = "0.5";
      btn.style.cursor = "not-allowed";
    }
  });

  sizeSlider.disabled = true;
}

function enableControls(){

  isSorting = false;

  document.querySelectorAll("button").forEach(btn=>{

    btn.disabled = false;
    btn.style.opacity = "1";
    btn.style.cursor = "pointer";
  });

  sizeSlider.disabled = false;
}

function generateArray(){

  stopSorting = false;

  if(isSorting) return;

  array = [];

  for(let i=0;i<sizeSlider.value;i++){

    array.push(
      Math.floor(Math.random()*450)+20
    );
  }

  renderBars();
}

function renderBars(){

  container.innerHTML = "";

  for(let value of array){

    const bar = document.createElement("div");

    bar.classList.add("bar");

    bar.style.height = `${value}px`;

    bar.style.width =
    `${Math.floor(900/array.length)}px`;

    bar.innerText = value;

    container.appendChild(bar);
  }
}

function updateInfo(name,time,space,stable){

  algoName.innerText = name;
  timeText.innerText = `Time Complexity: ${time}`;
  spaceText.innerText = `Space Complexity: ${space}`;
  stableText.innerText = `Stable: ${stable}`;
}

generateBtn.addEventListener("click",generateArray);

sizeSlider.addEventListener("input",generateArray);

document.getElementById("stop")
.addEventListener("click", () => {

  stopSorting = true;

  enableControls();
});

generateArray();


// ================= BUBBLE SORT =================

document.getElementById("bubble")
.addEventListener("click",bubbleSort);

async function bubbleSort(){

  stopSorting = false;

  updateInfo(
    "Bubble Sort",
    "O(n²)",
    "O(1)",
    "Yes"
  );

  disableControls();

  const bars = document.getElementsByClassName("bar");

  let speed = 201 - speedSlider.value;

  for(let i=0;i<array.length;i++){

    if(stopSorting){
      enableControls();
      return;
    }

    for(let j=0;j<array.length-i-1;j++){

      if(stopSorting){
        enableControls();
        return;
      }

      bars[j].style.background = "red";
      bars[j+1].style.background = "red";

      await sleep(speed);

      if(array[j] > array[j+1]){

        swap(array,j,j+1);

        bars[j].style.height =
        `${array[j]}px`;

        bars[j+1].style.height =
        `${array[j+1]}px`;

        bars[j].innerText = array[j];
        bars[j+1].innerText = array[j+1];
      }

      bars[j].style.background = "#38bdf8";
      bars[j+1].style.background = "#38bdf8";
    }

    bars[array.length-i-1]
    .style.background = "green";
  }

  enableControls();
}


// ================= SELECTION SORT =================

document.getElementById("selection")
.addEventListener("click",selectionSort);

async function selectionSort(){

  stopSorting = false;

  updateInfo(
    "Selection Sort",
    "O(n²)",
    "O(1)",
    "No"
  );

  disableControls();

  const bars = document.getElementsByClassName("bar");

  let speed = 201 - speedSlider.value;

  for(let i=0;i<array.length;i++){

    if(stopSorting){
      enableControls();
      return;
    }

    let minIndex = i;

    bars[minIndex].style.background = "yellow";

    for(let j=i+1;j<array.length;j++){

      if(stopSorting){
        enableControls();
        return;
      }

      bars[j].style.background = "red";

      await sleep(speed);

      if(array[j] < array[minIndex]){

        bars[minIndex].style.background = "#38bdf8";

        minIndex = j;

        bars[minIndex].style.background = "yellow";
      }

      bars[j].style.background = "#38bdf8";
    }

    swap(array,i,minIndex);

    bars[i].style.height = `${array[i]}px`;
    bars[minIndex].style.height = `${array[minIndex]}px`;

    bars[i].innerText = array[i];
    bars[minIndex].innerText = array[minIndex];

    bars[i].style.background = "green";
  }

  enableControls();
}


// ================= INSERTION SORT =================

document.getElementById("insertion")
.addEventListener("click",insertionSort);

async function insertionSort(){

  stopSorting = false;

  updateInfo(
    "Insertion Sort",
    "O(n²)",
    "O(1)",
    "Yes"
  );

  disableControls();

  const bars = document.getElementsByClassName("bar");

  let speed = 201 - speedSlider.value;

  bars[0].style.background = "green";

  for(let i=1;i<array.length;i++){

    if(stopSorting){
      enableControls();
      return;
    }

    let key = array[i];

    let j = i - 1;

    bars[i].style.background = "red";

    await sleep(speed);

    while(j >= 0 && array[j] > key){

      if(stopSorting){
        enableControls();
        return;
      }

      bars[j].style.background = "yellow";

      array[j+1] = array[j];

      bars[j+1].style.height =
      `${array[j+1]}px`;

      bars[j+1].innerText =
      array[j+1];

      j--;

      await sleep(speed);
    }

    array[j+1] = key;

    bars[j+1].style.height =
    `${key}px`;

    bars[j+1].innerText = key;

    for(let k=0;k<=i;k++){
      bars[k].style.background = "green";
    }
  }

  enableControls();
}


// ================= MERGE SORT =================

document.getElementById("merge")
.addEventListener("click",async ()=>{

  stopSorting = false;

  updateInfo(
    "Merge Sort",
    "O(n log n)",
    "O(n)",
    "Yes"
  );

  disableControls();

  await mergeSort(array,0,array.length-1);

  enableControls();
});

async function mergeSort(arr,left,right){

  if(stopSorting) return;

  if(left >= right) return;

  const mid = Math.floor((left+right)/2);

  await mergeSort(arr,left,mid);

  await mergeSort(arr,mid+1,right);

  await merge(arr,left,mid,right);
}

async function merge(arr,left,mid,right){

  const bars =
  document.getElementsByClassName("bar");

  let speed = 201 - speedSlider.value;

  let temp = [];

  let i = left;
  let j = mid+1;

  while(i<=mid && j<=right){

    if(stopSorting){
      enableControls();
      return;
    }

    bars[i].style.background = "red";
    bars[j].style.background = "red";

    await sleep(speed);

    if(arr[i] < arr[j]){
      temp.push(arr[i++]);
    }
    else{
      temp.push(arr[j++]);
    }
  }

  while(i<=mid){
    temp.push(arr[i++]);
  }

  while(j<=right){
    temp.push(arr[j++]);
  }

  for(let k=left;k<=right;k++){

    if(stopSorting){
      enableControls();
      return;
    }

    arr[k] = temp[k-left];

    bars[k].style.height =
    `${arr[k]}px`;

    bars[k].innerText = arr[k];

    bars[k].style.background = "green";

    await sleep(speed);
  }
}


// ================= QUICK SORT =================

document.getElementById("quick")
.addEventListener("click",async ()=>{

  stopSorting = false;

  updateInfo(
    "Quick Sort",
    "O(n log n)",
    "O(log n)",
    "No"
  );

  disableControls();

  await quickSort(array,0,array.length-1);

  if(!stopSorting){

    const bars =
    document.getElementsByClassName("bar");

    for(let bar of bars){
      bar.style.background = "green";
    }
  }

  enableControls();
});

async function quickSort(arr,low,high){

  if(stopSorting) return;

  if(low < high){

    let pi = await partition(arr,low,high);

    await quickSort(arr,low,pi-1);

    await quickSort(arr,pi+1,high);
  }
}

async function partition(arr,low,high){

  const bars =
  document.getElementsByClassName("bar");

  let speed = 201 - speedSlider.value;

  let pivot = arr[high];

  bars[high].style.background = "purple";

  let i = low - 1;

  for(let j=low;j<high;j++){

    if(stopSorting){
      enableControls();
      return;
    }

    bars[j].style.background = "red";

    await sleep(speed);

    if(arr[j] < pivot){

      i++;

      bars[i].style.background = "yellow";

      swap(arr,i,j);

      bars[i].style.height =
      `${arr[i]}px`;

      bars[j].style.height =
      `${arr[j]}px`;

      bars[i].innerText = arr[i];
      bars[j].innerText = arr[j];

      await sleep(speed);
    }

    bars[j].style.background = "#38bdf8";
  }

  swap(arr,i+1,high);

  bars[i+1].style.height =
  `${arr[i+1]}px`;

  bars[high].style.height =
  `${arr[high]}px`;

  bars[i+1].innerText = arr[i+1];
  bars[high].innerText = arr[high];

  bars[high].style.background = "#38bdf8";

  return i+1;
}