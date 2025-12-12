const calc = document.getElementById("conte");
const capacity = document.getElementById("capacity");
const arrivalss = document.getElementById("arrivals");
const servicee = document.getElementById("service");
const m = document.getElementById("m");
const time = document.getElementById("time");
const number = document.getElementById("number");
const kendellNotation = document.getElementById("kendellNotation");
const container = document.getElementById("diagram");
// ////////////////////////////////////////

////////////////////////////////
//clic Event
document.getElementById("btn").addEventListener("click", function () {
  if (validate()) {
    displayCalc();
    drawFullDiagram();
    validate();

    // console.log(m.value);
  } else {
    console.log("enter all inputs");
    document.getElementById("conte").innerHTML = `
                  <div class="col-lg-12 pt-3">
            <h2 class=" fs-1 text-center bg-secondary rounded p-2 ">
            Please Enter the required inpouts</h2>
          </div>
      `;
    // document.getElementById("diagram").classList.add("d-none");
  }
  console.log(validate());
});

let nOfT;
let ti = 40; // need to calc the ti

// n(t)
function calcTime() {
  if (+time.value < +arrivalss.value) {
    nOfT = 0;
    console.log("Casssssssssssse 1");
  } else if (+time.value >= +arrivalss.value && +time.value < ti) {
    console.log("Casssssssssssse 2");
    nOfT =
      Math.floor(+time.value / +arrivalss.value) -
      Math.floor((+time.value - +arrivalss.value) * (1 / +servicee.value));
  } else if (+time.value >= ti) {
    if (+servicee.value % +arrivalss.value === 0) {
      console.log("spciall casse ");
      nOfT = ` (k-1) =${+capacity.value}`;
    } else {
      console.log("cassssssssssssssssssssee3");
      nOfT = `(k-1)or(k-2) = ${+capacity.value - 1} Or ${+capacity.value}`;
    }
  }
}

function displayCalc() {
  calcTime();
  document.getElementById("conte").innerHTML = `
              <div class="col-lg-12 pt-3">
            <h2 class=" fs-1 text-center bg-secondary rounded p-2 ">${
              servicee.value < arrivalss.value
                ? "Case  (1/&lambda; > 1/ &mu;)"
                : servicee.value % arrivalss.value === 0
                ? "Case  (1/&lambda; < 1/ &mu;), And This Is Special Case [m(1/&lambda;) = 1/ &mu; ]"
                : "Case  (1/&lambda; < 1/ &mu;) "
            }</h2>
          </div>
              <div class="col-lg-6 pt-3">
            <h3>The Arrival rate (&lambda;) = 1 / ${
              arrivalss.value ? arrivalss.value : "&lambda;"
            }</h3>
          </div>
          <div class="col-lg-6 pt-3">
            <h3>The Service rate (&mu;) = 1 / ${
              servicee.value ? servicee.value : "&mu;"
            }</h3>
          </div>
        
          <div class="col-lg-12 mt-3 pb-3">
            <h3 class="fw-bold">
              Number Of Customers In The System At n(${
                time.value ? time.value : "t"
              })=  ${nOfT}
            </h3>
          </div>
          <div class="col-lg-12 mt-3 pb-3">
            <h3 class="fw-bold  ">
              The Waiting To Customers  W<sub>q</sub>(${
                number.value ? number.value : "n"
              })=  ${
    number.value
      ? (+servicee.value - +arrivalss.value) * (+number.value - 1)
      : "enter the number of customer "
  }
            </h3>
          </div>
  `;
}
// helper arrow drawing

function drawFullDiagram() {
  let arrivals = [];
  let service = [+arrivalss.value];
  let serviceListForCaseTwo1 = [];
  let serviceListForCaseTwo = [];
  let arrivalsListForCaseTwo = [];
  let arrivalsListForCaseTwo1 = [];
  for (let i = 1; i <= 90; i++) {
    arrivals.push(+arrivalss.value * i);
    service.push(+arrivalss.value + +servicee.value * i);
  }
  for (let i = 0; i < m.value; i++) {
    serviceListForCaseTwo1.push(+servicee.value * i + 1);
    if (arrivals[i] < +m.value * +servicee.value) {
      arrivalsListForCaseTwo.push(
        +m.value * +servicee.value + +servicee.value * (i + 1)
      );
    }
  }
  for (let i = 1; i <= 90; i++) {
    if (arrivals[i] >= +m.value * +servicee.value) {
      arrivalsListForCaseTwo1.push(+arrivals[i] + +servicee.value);
    }
  }
  serviceListForCaseTwo = serviceListForCaseTwo1
    .concat(arrivalsListForCaseTwo)
    .concat(arrivalsListForCaseTwo1);

  // const arrivals = [
  //   +arrivalss.value,
  //   arrivalss.value * 2,
  //   arrivalss.value * 3,
  //   arrivalss.value * 4,
  //   arrivalss.value * 5,
  //   arrivalss.value * 6,
  //   arrivalss.value * 7,
  //   arrivalss.value * 8,
  //   arrivalss.value * 9,
  //   arrivalss.value * 10,
  //   arrivalss.value * 11,
  //   arrivalss.value * 12,
  //   arrivalss.value * 13,
  //   arrivalss.value * 14,
  //   arrivalss.value * 15,
  //   arrivalss.value * 16,
  //   arrivalss.value * 17,
  //   arrivalss.value * 18,
  //   arrivalss.value * 19,
  //   arrivalss.value * 20,
  //   arrivalss.value * 21,
  //   arrivalss.value * 22,
  //   arrivalss.value * 23,
  //   arrivalss.value * 24,
  //   arrivalss.value * 25,
  //   arrivalss.value * 26,
  //   arrivalss.value * 27,
  //   arrivalss.value * 28,
  //   arrivalss.value * 29,
  //   arrivalss.value * 30,
  //   arrivalss.value * 31,
  //   arrivalss.value * 32,
  //   arrivalss.value * 33,
  //   arrivalss.value * 34,
  //   arrivalss.value * 35,
  //   arrivalss.value * 36,
  //   arrivalss.value * 37,
  //   arrivalss.value * 38,
  //   arrivalss.value * 39,
  //   arrivalss.value * 40,
  //   arrivalss.value * 41,
  //   arrivalss.value * 42,
  //   arrivalss.value * 43,
  //   arrivalss.value * 44,
  //   arrivalss.value * 45,
  // ];
  console.log(arrivals);

  // const service = [
  //   +arrivalss.value,
  //   +arrivalss.value + +servicee.value,
  //   +arrivalss.value + +servicee.value * 2,
  //   +arrivalss.value + +servicee.value * 3,
  //   +arrivalss.value + +servicee.value * 4,
  //   +arrivalss.value + +servicee.value * 5,
  //   +arrivalss.value + +servicee.value * 6,
  //   +arrivalss.value + +servicee.value * 7,
  //   +arrivalss.value + +servicee.value * 8,
  //   +arrivalss.value + +servicee.value * 9,
  //   +arrivalss.value + +servicee.value * 10,
  //   +arrivalss.value + +servicee.value * 11,
  //   +arrivalss.value + +servicee.value * 12,
  //   +arrivalss.value + +servicee.value * 13,
  //   +arrivalss.value + +servicee.value * 14,
  //   +arrivalss.value + +servicee.value * 15,
  //   +arrivalss.value + +servicee.value * 16,
  //   +arrivalss.value + +servicee.value * 17,
  //   +arrivalss.value + +servicee.value * 18,
  //   +arrivalss.value + +servicee.value * 19,
  //   +arrivalss.value + +servicee.value * 20,
  //   +arrivalss.value + +servicee.value * 21,
  //   +arrivalss.value + +servicee.value * 22,
  //   +arrivalss.value + +servicee.value * 23,
  //   +arrivalss.value + +servicee.value * 24,
  //   +arrivalss.value + +servicee.value * 25,
  //   +arrivalss.value + +servicee.value * 26,
  //   +arrivalss.value + +servicee.value * 27,
  //   +arrivalss.value + +servicee.value * 28,
  //   +arrivalss.value + +servicee.value * 29,
  //   +arrivalss.value + +servicee.value * 30,
  //   +arrivalss.value + +servicee.value * 31,
  //   +arrivalss.value + +servicee.value * 32,
  //   +arrivalss.value + +servicee.value * 33,
  //   +arrivalss.value + +servicee.value * 34,
  //   +arrivalss.value + +servicee.value * 35,
  //   +arrivalss.value + +servicee.value * 36,
  //   +arrivalss.value + +servicee.value * 37,
  //   +arrivalss.value + +servicee.value * 38,
  //   +arrivalss.value + +servicee.value * 39,
  //   +arrivalss.value + +servicee.value * 40,
  //   +arrivalss.value + +servicee.value * 41,
  //   +arrivalss.value + +servicee.value * 42,
  //   +arrivalss.value + +servicee.value * 43,
  //   +arrivalss.value + +servicee.value * 44,
  //   +arrivalss.value + +servicee.value * 45,
  // ];
  console.log(service);
  console.log(serviceListForCaseTwo1);
  console.log(arrivalsListForCaseTwo1);
  console.log(arrivalsListForCaseTwo);
  console.log(serviceListForCaseTwo);

  container.innerHTML = "";
  const layers = ["A customer arrives", "A customer enters to be served"];
  function drawArrows(rowIndex, data, color) {
    const rows = container.children;
    const row = rows[rowIndex];
    row.style.overflow = "hidden";
    row.style.borderLeft = "3px solid black";
    data.forEach((t, i) => {
      const wrap = document.createElement("div");
      wrap.style.position = "absolute";
      wrap.style.left = t * 12.5 + "px";
      wrap.style.top = "45px";
      wrap.style.textAlign = "center";

      const label = document.createElement("div");
      label.innerText = "C" + (i + 1);
      label.style.marginLeft = "-5px";
      label.style.fontSize = "15px";
      label.style.color = color[i];

      const arrow = document.createElement("div");
      arrow.style.width = "2px";
      arrow.style.height = "71px";

      arrow.style.background = color[i];

      wrap.appendChild(label);
      wrap.appendChild(arrow);
      row.appendChild(wrap);
    });
  }
  // create rows
  layers.forEach((title) => {
    const row = document.createElement("div");
    row.style.position = "relative";
    row.style.height = "140px";
    row.style.borderBottom = "2px solid #000";

    const label = document.createElement("div");
    label.innerText = title;
    label.style.position = "absolute";
    label.style.left = "0";
    label.style.top = "0";
    row.appendChild(label);

    for (let i = 0; i <= 90; i += 2) {
      const line = document.createElement("div");
      line.style.position = "absolute";
      line.style.left = i * 12.5 + "px";
      line.style.top = "0";
      line.style.bottom = "0";
      line.style.width = "1px";
      line.style.borderLeft = "1px dotted gray";
      row.appendChild(line);
    }

    container.appendChild(row);
  });

  // draw X-axis
  const axis = document.createElement("div");
  axis.className = "d-flex mt-2";
  for (let i = 0; i <= 90; i += 2) {
    const tick = document.createElement("div");
    tick.style.width = "25px";
    tick.style.textAlign = "start";
    tick.innerText = i;
    tick.style.marginTop = "-10px";
    tick.style.marginBottom = "80px";
    tick.style.fontSize = "12px";

    axis.appendChild(tick);
  }
  container.appendChild(axis);

  const colors = [
    "red",
    "blue",
    "green",
    "brown",
    "purple",
    "orange",
    "green",
    "brown",
    "purple",
    "blue",
    "green",
    "brown",
    "purple",
    "orange",
    "brown",
    "purple",
    "blue",
    "green",
    "purple",
    "orange",
    "green",
    "brown",
    "purple",
    "blue",
    "green",
    "brown",
    "purple",
    "orange",
    "brown",
    "purple",
    "blue",
    "green",
    "purple",
    "orange",
    "green",
    "brown",
    "purple",
    "blue",
    "green",
    "brown",
    "purple",
    "orange",
    "brown",
    "purple",
    "blue",
    "green",
    "purple",
    "orange",
    "green",
    "brown",
    "purple",
    "blue",
    "green",
    "brown",
    "purple",
    "orange",
    "brown",
    "purple",
    "blue",
    "green",
    "purple",
    "orange",
    "green",
    "brown",
    "purple",
    "blue",
    "green",
    "brown",
    "purple",
    "orange",
    "brown",
    "purple",
    "blue",
    "green",
    "brown",
    "purple",
    "orange",
    "green",
    "brown",
  ];

  // draw n(t)
  const nChart = document.createElement("div");
  nChart.style.height = "227px";
  nChart.style.borderLeft = "3px solid black";
  nChart.style.borderBottom = "3px solid black";
  nChart.style.position = "relative";
  nChart.style.marginTop = "40px";

  // //////////////////////////////////////

  function buildCase1(arrivals, serviceStart) {
    let nt = [];
    let current = 0; // عدد العملاء الحالي في الطابور
    drawArrows(0, arrivals, colors);
    drawArrows(1, service, colors);
    for (let t = 0; t <= 90; t++) {
      // الطابور لا ينزل تحت الصفر
      if (current < 0) {
        current = 0;
      }
      //  إضافة +1 فقط عند أول وصول
      if (t === arrivals[0]) {
        current++;
      }
      if (servicee.value % arrivalss.value === 0) {
        // فحص هل يوجد عميل دخل الخدمة عند الزمن t
        serviceStart.forEach((s) => {
          if (current < capacity.value) {
            if (s === t) {
              current--; // إنقاص الطابور
            }
          }
        });
        // فحص هل يوجد عميل وصل عند الزمن t
        arrivals.forEach((a) => {
          if (current < capacity.value) {
            if (a === t) {
              current++; // زيادة الطابور
            }
          }
        });
      } else {
        // فحص هل يوجد عميل دخل الخدمة عند الزمن t
        serviceStart.forEach((s) => {
          if (s === t) {
            current--; // إنقاص الطابور
          }
        });
        // فحص هل يوجد عميل وصل عند الزمن t
        arrivals.forEach((a) => {
          if (current < capacity.value) {
            if (a === t) {
              current++; // زيادة الطابور
            }
          }
        });
      }

      // تخزين القيمة
      nt.push({
        t: t,
        count: current,
      });
    }

    return nt;
  }

  function buildCase2(arrivals, serviceStart) {
    console.log("hi in casse 2");
    drawArrows(0, arrivals, colors);
    drawArrows(1, serviceListForCaseTwo, colors);
    let nt = [];
    let current = m.value; // عدد العملاء الحالي في الطابور

    for (let t = 0; t <= 90; t++) {
      serviceStart.forEach((s) => {
        if (s === t) {
          current--; // إنقاص الطابور
        }
      });
      // فحص هل يوجد عميل وصل عند الزمن t
      arrivals.forEach((a) => {
        if (a === t) {
          current++; // زيادة الطابور
        }
      });
      // //  إضافة +1 فقط عند أول وصول
      // if (t === arrivals[0]) {
      //   current++;
      // }
      // فحص هل يوجد عميل دخل الخدمة عند الزمن t

      // الطابور لا ينزل تحت الصفر
      if (current < 0) {
        current = 0;
      }

      // تخزين القيمة
      nt.push({
        t: t,
        count: current,
      });
    }

    return nt;
  }

  if (arrivalss.value >= servicee.value) {
    var nt = buildCase2(arrivals, serviceListForCaseTwo);
  } else {
    var nt = buildCase1(arrivals, service);
  }

  console.log(nt);

  // //////////////////////////////////////

  // draw steps
  nt.forEach((p, i) => {
    if (i === 0) return;
    const step = document.createElement("div");
    step.style.position = "absolute";
    step.style.left = nt[i - 1].t * 12.5 + "px";
    step.style.top = 200 - nt[i - 1].count * 20 + "px";
    step.style.width = "12.5px";
    step.style.height = 2 + nt[i - 1].count * 20 + "px";
    step.style.marginTop = "22.5px";
    step.style.background = "purple";
    nChart.appendChild(step);
  });

  // Y numbers
  for (let y = 1; y <= 13; y++) {
    const yn = document.createElement("div");
    yn.innerText = y;
    yn.style.position = "absolute";
    yn.style.left = "-20px";
    yn.style.top = 200 - y * 20 + "px";
    yn.style.width = "100%";
    yn.style.borderBottom = "1px dotted gray";
    nChart.appendChild(yn);
  }
  for (let y = 0; y <= 90; y += 2) {
    const ylay = document.createElement("div");
    ylay.style.position = "absolute";
    ylay.style.left = y * 12.5 + "px";
    ylay.style.bottom = "0";
    ylay.style.width = "1px";
    ylay.style.height = "405px";
    ylay.style.borderLeft = "1px dotted gray";

    nChart.appendChild(ylay);
  }

  // X numbers under n(t)
  const axis2 = document.createElement("div");
  axis2.className = "d-flex mt-1";
  for (let i = 0; i <= 90; i += 2) {
    const t = document.createElement("div");
    t.style.width = "25px";
    t.style.fontSize = "12px";
    t.style.textAlign = "start";
    t.style.zIndex = "99999";
    t.innerText = i;
    axis2.appendChild(t);
  }

  container.appendChild(nChart);
  container.appendChild(axis2);
}
//////////////////////////////
//regex
const regexInt = /^[1-9]\d*$/;
const regexKendall = /^[A-Z]\/[A-Z]\/\d+\/\d+$/;
const regexFloat = /^\d+(\.\d+)?$/;

function setValid(id) {
  const el = document.getElementById(id);
  el.classList.remove("is-invalid");
  el.classList.add("is-valid");
}

function setInvalid(id) {
  const el = document.getElementById(id);
  el.classList.remove("is-valid");
  el.classList.add("is-invalid");
}

function validate() {
  let ok = true;

  // arrival
  if (regexInt.test(arrivalss.value)) setValid("arrivals");
  else {
    setInvalid("arrivals");
    ok = false;
  }

  // service
  if (regexInt.test(servicee.value)) setValid("service");
  else {
    setInvalid("service");
    ok = false;
  }

  // M
  if (regexInt.test(m.value)) setValid("m");
  else {
    if (+arrivalss.value >= +servicee.value) {
      ok = false;
    } else {
      ok = true;
    }
  }

  // capacity
  if (regexInt.test(capacity.value)) setValid("capacity");
  else {
    if (+arrivalss.value < servicee.value) {
      setInvalid("capacity");
      ok = false;
    }
  }

  // kendall
  if (regexKendall.test(kendellNotation.value)) setValid("kendellNotation");

  // n(t)
  if (regexInt.test(time.value)) setValid("time");

  // Wq(n)
  if (regexInt.test(number.value)) setValid("number");

  return ok;
}

////////////////////////////////

// const calc = document.getElementById("conte");
// const arrivalss = document.getElementById("arrivals");
// const servicee = document.getElementById("service");
// const time = document.getElementById("time");
// const number = document.getElementById("number");
// const container = document.getElementById("diagram");
// document.getElementById("btn").addEventListener("click", function () {
//   displayCalc();
//   drawFullDiagram();
// });

// function displayCalc() {
//   document.getElementById("conte").innerHTML = `
//               <div class="col-lg-6 pt-3">
//             <h3>The Arrival rate (&lambda;) = 1 / ${
//               arrivalss.value ? arrivalss.value : "&lambda;"
//             }</h3>
//           </div>
//           <div class="col-lg-6 pt-3">
//             <h3>The Service rate (&mu;) = 1 / ${
//               servicee.value ? servicee.value : "&mu;"
//             }</h3>
//           </div>
//           <div class="col-lg-12 mt-3 pb-3">
//             <h3 class="fw-bold">
//               Number Of Customers In The System At n(${
//                 time.value ? time.value : "t"
//               })=  ${
//     Math.floor(time.value / arrivalss.value) -
//     Math.floor((time.value - arrivalss.value) * (1 / servicee.value))
//   }
//             </h3>
//           </div>
//           <div class="col-lg-12 mt-3 pb-3">
//             <h3 class="fw-bold  ">
//               The Waiting To Customers  W<sub>q</sub>(${
//                 number.value ? number.value : "n"
//               })=  ${
//     number.value
//       ? (servicee.value - arrivalss.value) * (number.value - 1)
//       : "enter the number of customer "
//   }
//             </h3>
//           </div>
//   `;
// }

// function drawFullDiagram() {
//   let arrivals = [];
//   let service = [+arrivalss.value];
//   for (let i = 1; i <= 45; i++) {
//     arrivals.push(arrivalss.value * i);
//   }
//   for (let i = 1; i <= 45; i++) {
//     service.push(+arrivalss.value + +servicee.value * i);
//   }
//   // const arrivals = [
//   //   +arrivalss.value,
//   //   arrivalss.value * 2,
//   //   arrivalss.value * 3,
//   //   arrivalss.value * 4,
//   //   arrivalss.value * 5,
//   //   arrivalss.value * 6,
//   //   arrivalss.value * 7,
//   //   arrivalss.value * 8,
//   //   arrivalss.value * 9,
//   //   arrivalss.value * 10,
//   //   arrivalss.value * 11,
//   //   arrivalss.value * 12,
//   //   arrivalss.value * 13,
//   //   arrivalss.value * 14,
//   //   arrivalss.value * 15,
//   //   arrivalss.value * 16,
//   //   arrivalss.value * 17,
//   //   arrivalss.value * 18,
//   //   arrivalss.value * 19,
//   //   arrivalss.value * 20,
//   //   arrivalss.value * 21,
//   //   arrivalss.value * 22,
//   //   arrivalss.value * 23,
//   //   arrivalss.value * 24,
//   //   arrivalss.value * 25,
//   //   arrivalss.value * 26,
//   //   arrivalss.value * 27,
//   //   arrivalss.value * 28,
//   //   arrivalss.value * 29,
//   //   arrivalss.value * 30,
//   //   arrivalss.value * 31,
//   //   arrivalss.value * 32,
//   //   arrivalss.value * 33,
//   //   arrivalss.value * 34,
//   //   arrivalss.value * 35,
//   //   arrivalss.value * 36,
//   //   arrivalss.value * 37,
//   //   arrivalss.value * 38,
//   //   arrivalss.value * 39,
//   //   arrivalss.value * 40,
//   //   arrivalss.value * 41,
//   //   arrivalss.value * 42,
//   //   arrivalss.value * 43,
//   //   arrivalss.value * 44,
//   //   arrivalss.value * 45,
//   // ];
//   console.log(arrivals);

//   // const service = [
//   //   +arrivalss.value,
//   //   +arrivalss.value + +servicee.value,
//   //   +arrivalss.value + +servicee.value * 2,
//   //   +arrivalss.value + +servicee.value * 3,
//   //   +arrivalss.value + +servicee.value * 4,
//   //   +arrivalss.value + +servicee.value * 5,
//   //   +arrivalss.value + +servicee.value * 6,
//   //   +arrivalss.value + +servicee.value * 7,
//   //   +arrivalss.value + +servicee.value * 8,
//   //   +arrivalss.value + +servicee.value * 9,
//   //   +arrivalss.value + +servicee.value * 10,
//   //   +arrivalss.value + +servicee.value * 11,
//   //   +arrivalss.value + +servicee.value * 12,
//   //   +arrivalss.value + +servicee.value * 13,
//   //   +arrivalss.value + +servicee.value * 14,
//   //   +arrivalss.value + +servicee.value * 15,
//   //   +arrivalss.value + +servicee.value * 16,
//   //   +arrivalss.value + +servicee.value * 17,
//   //   +arrivalss.value + +servicee.value * 18,
//   //   +arrivalss.value + +servicee.value * 19,
//   //   +arrivalss.value + +servicee.value * 20,
//   //   +arrivalss.value + +servicee.value * 21,
//   //   +arrivalss.value + +servicee.value * 22,
//   //   +arrivalss.value + +servicee.value * 23,
//   //   +arrivalss.value + +servicee.value * 24,
//   //   +arrivalss.value + +servicee.value * 25,
//   //   +arrivalss.value + +servicee.value * 26,
//   //   +arrivalss.value + +servicee.value * 27,
//   //   +arrivalss.value + +servicee.value * 28,
//   //   +arrivalss.value + +servicee.value * 29,
//   //   +arrivalss.value + +servicee.value * 30,
//   //   +arrivalss.value + +servicee.value * 31,
//   //   +arrivalss.value + +servicee.value * 32,
//   //   +arrivalss.value + +servicee.value * 33,
//   //   +arrivalss.value + +servicee.value * 34,
//   //   +arrivalss.value + +servicee.value * 35,
//   //   +arrivalss.value + +servicee.value * 36,
//   //   +arrivalss.value + +servicee.value * 37,
//   //   +arrivalss.value + +servicee.value * 38,
//   //   +arrivalss.value + +servicee.value * 39,
//   //   +arrivalss.value + +servicee.value * 40,
//   //   +arrivalss.value + +servicee.value * 41,
//   //   +arrivalss.value + +servicee.value * 42,
//   //   +arrivalss.value + +servicee.value * 43,
//   //   +arrivalss.value + +servicee.value * 44,
//   //   +arrivalss.value + +servicee.value * 45,
//   // ];
//   console.log(service);

//   container.innerHTML = "";
//   const layers = ["A customer arrives", "A customer enters to be served"];

//   // create rows
//   layers.forEach((title) => {
//     const row = document.createElement("div");
//     row.style.position = "relative";
//     row.style.height = "140px";
//     row.style.borderBottom = "2px solid #000";

//     const label = document.createElement("div");
//     label.innerText = title;
//     label.style.position = "absolute";
//     label.style.left = "0";
//     label.style.top = "0";
//     row.appendChild(label);

//     for (let i = 0; i <= 45; i++) {
//       const line = document.createElement("div");
//       line.style.position = "absolute";
//       line.style.left = i * 25 + "px";
//       line.style.top = "0";
//       line.style.bottom = "0";
//       line.style.width = "1px";
//       line.style.borderLeft = "1px dotted gray";
//       row.appendChild(line);
//     }

//     container.appendChild(row);
//   });

//   // draw X-axis
//   const axis = document.createElement("div");
//   axis.className = "d-flex mt-2";
//   for (let i = 0; i <= 45; i++) {
//     const tick = document.createElement("div");
//     tick.style.width = "25px";
//     tick.style.textAlign = "start";
//     tick.innerText = i;
//     tick.style.marginTop = "-10px";
//     tick.style.marginBottom = "80px";
//     tick.style.fontSize = "12px";

//     axis.appendChild(tick);
//   }
//   container.appendChild(axis);

//   // helper arrow drawing
//   function drawArrows(rowIndex, data, color) {
//     const rows = container.children;
//     const row = rows[rowIndex];
//     row.style.overflow = "hidden";
//     row.style.borderLeft = "3px solid black";
//     data.forEach((t, i) => {
//       const wrap = document.createElement("div");
//       wrap.style.position = "absolute";
//       wrap.style.left = t * 25 + "px";
//       wrap.style.top = "45px";
//       wrap.style.textAlign = "center";

//       const label = document.createElement("div");
//       label.innerText = "C" + (i + 1);
//       label.style.marginLeft = "-5px";
//       label.style.fontSize = "15px";
//       label.style.color = color[i];

//       const arrow = document.createElement("div");
//       arrow.style.width = "2px";
//       arrow.style.height = "71px";

//       arrow.style.background = color[i];

//       wrap.appendChild(label);
//       wrap.appendChild(arrow);
//       row.appendChild(wrap);
//     });
//   }

//   const colors = [
//     "red",
//     "blue",
//     "green",
//     "brown",
//     "purple",
//     "orange",
//     "green",
//     "brown",
//     "purple",
//     "blue",
//     "green",
//     "brown",
//     "purple",
//     "orange",
//     "brown",
//     "purple",
//     "blue",
//     "green",
//     "purple",
//     "orange",
//     "green",
//     "brown",
//     "purple",
//     "blue",
//     "green",
//     "brown",
//     "purple",
//     "orange",
//     "brown",
//     "purple",
//     "blue",
//     "green",
//     "purple",
//     "orange",
//     "green",
//     "brown",
//     "purple",
//     "blue",
//     "green",
//     "brown",
//     "purple",
//     "orange",
//     "brown",
//     "purple",
//     "blue",
//     "green",
//     "purple",
//     "orange",
//     "green",
//     "brown",
//     "purple",
//     "blue",
//     "green",
//     "brown",
//     "purple",
//     "orange",
//     "brown",
//     "purple",
//     "blue",
//     "green",
//     "purple",
//     "orange",
//     "green",
//     "brown",
//     "purple",
//     "blue",
//     "green",
//     "brown",
//     "purple",
//     "orange",
//     "brown",
//     "purple",
//     "blue",
//     "green",
//     "brown",
//     "purple",
//     "orange",
//     "green",
//     "brown",
//   ];
//   drawArrows(0, arrivals, colors);
//   drawArrows(1, service, colors);

//   // draw n(t)
//   const nChart = document.createElement("div");
//   nChart.style.height = "227px";
//   nChart.style.borderLeft = "3px solid black";
//   nChart.style.borderBottom = "3px solid black";
//   nChart.style.position = "relative";
//   nChart.style.marginTop = "40px";

//   // //////////////////////////////////////

//   function buildNt(arrivals, serviceStart) {
//     let nt = [];
//     let current = 0; // عدد العملاء الحالي في الطابور

//     for (let t = 0; t <= 45; t++) {
//       // فحص هل يوجد عميل وصل عند الزمن t
//       arrivals.forEach((a) => {
//         if (a === t) {
//           current++; // زيادة الطابور
//         }
//       });
//       //  إضافة +1 فقط عند أول وصول
//       if (t === arrivals[0]) {
//         current++;
//       }
//       // فحص هل يوجد عميل دخل الخدمة عند الزمن t
//       serviceStart.forEach((s) => {
//         if (s === t) {
//           current--; // إنقاص الطابور
//         }
//       });

//       // الطابور لا ينزل تحت الصفر
//       if (current < 0) {
//         current = 0;
//       }

//       // تخزين القيمة
//       nt.push({
//         t: t,
//         count: current,
//       });
//     }

//     return nt;
//   }

//   const nt = buildNt(arrivals, service);
//   console.log(nt);

//   // //////////////////////////////////////

//   // draw steps
//   nt.forEach((p, i) => {
//     if (i === 0) return;
//     const step = document.createElement("div");
//     step.style.position = "absolute";
//     step.style.left = nt[i - 1].t * 25 + "px";
//     step.style.top = 200 - nt[i - 1].count * 20 + "px";
//     step.style.width = "25px";
//     step.style.height = 2 + nt[i - 1].count * 20 + "px";
//     step.style.marginTop = "22.5px";
//     step.style.background = "purple";
//     nChart.appendChild(step);
//   });

//   // Y numbers
//   for (let y = 0; y <= 15; y++) {
//     const yn = document.createElement("div");
//     yn.innerText = y;
//     yn.style.position = "absolute";
//     yn.style.left = "-20px";
//     yn.style.top = 200 - y * 20 + "px";
//     yn.style.width = "100%";
//     yn.style.borderBottom = "1px dotted gray";
//     nChart.appendChild(yn);
//   }
//   for (let y = 0; y <= 45; y++) {
//     const ylay = document.createElement("div");
//     ylay.style.position = "absolute";
//     ylay.style.left = y * 25 + "px";
//     ylay.style.bottom = "0";
//     ylay.style.width = "1px";
//     ylay.style.height = "405px";
//     ylay.style.borderLeft = "1px dotted gray";

//     nChart.appendChild(ylay);
//   }

//   // X numbers under n(t)
//   const axis2 = document.createElement("div");
//   axis2.className = "d-flex mt-1";
//   for (let i = 0; i <= 45; i++) {
//     const t = document.createElement("div");
//     t.style.width = "25px";
//     t.style.fontSize = "12px";
//     t.style.textAlign = "start";
//     t.style.zIndex = "99999";
//     t.innerText = i;
//     axis2.appendChild(t);
//   }

//   container.appendChild(nChart);
//   container.appendChild(axis2);
// }
