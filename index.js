// let add_task = document.querySelector(".add_task");
// let new_ticket = document.querySelector("#new_ticket");
// let ticketVisile = false;

// let create_task_btn = document.querySelector(".create_task_btn");
// let task_list = document.querySelector("#task_list");

// add_task.addEventListener("click", function () {
//   if (ticketVisile) {
//     console.log("visible");
//     new_ticket.style.display = "none";
//   } else {
//     new_ticket.style.display = "flex";
//   }
//   ticketVisile = !ticketVisile;
// });

// // generate random id
// function generateRandomeId() {
//   const id = Date.now().toString(36) + Math.random().toString(36).slice(2);
//   console.log(id);
//   return id;
// }

// // fetch prioiryt
// let priority;
// let select_priority = document.querySelectorAll(".select_priority");
// select_priority.forEach((prio) => {
//   prio.addEventListener("click", function () {
//     select_priority.forEach((element) => element.classList.remove("active"));
//     priority = prio.getAttribute("value");
//     prio.classList.add("active");
//   });
// });

// // shift click
// document.addEventListener("keydown", function (event) {
//   if (event.key === "Shift") {
//     let task_details = document.querySelector("#task_details");
//     console.log(task_details.value);

//     console.log("Shift key pressed");
//     let new_task = document.createElement("div");
//     new_task.classList.add("ticket");
//     new_task.innerHTML = `
//       <div class="priority_colour ${priority}"></div>
//         <div class="task_id">
//              ${generateRandomeId()}
//         </div>
//         <div class="task-description">
//           ${task_details.value}
//         </div>
//          <div class="lock">
//     <i class="fa-solid fa-lock"></i>
//   </div>
//     `;
//     task_list.appendChild(new_task);
//     new_ticket.style.display = "none";
//     ticketVisile = !ticketVisile;
//     task_details.value = "";
//     priority = "";

//     handleLockIcon(new_task);
//     handleTicketColour(new_task);
//   }
// });

// function handleLockIcon(new_task) {
//   console.log(new_task);
//   let lock_div = new_task.children[3]; // .lock
//   let lock_icon = lock_div.children[0]; // <i>
//   let task_description = new_task.children[2];
//   lock_icon.addEventListener("click", function (event) {
//     event.stopPropagation();

//     if (lock_icon.classList.contains("fa-lock")) {
//       lock_icon.classList.remove("fa-lock");
//       lock_icon.classList.add("fa-lock-open");
//       task_description.setAttribute("contenteditable", "true");
//     } else {
//       lock_icon.classList.remove("fa-lock-open");
//       lock_icon.classList.add("fa-lock");
//       task_description.setAttribute("contenteditable", "false");
//     }
//   });
// }
// const color = ["green", "pink", "black", "blue"];
// function handleTicketColour(new_task) {
//   let bandColor = new_task.children[0];
//   bandColor.addEventListener("click", function () {
//     let curentColor = bandColor.classList[1];
//     console.log(curentColor);
//     let currentIndex = color.indexOf(curentColor);
//     console.log(currentIndex);
//     if (currentIndex <= 3) {
//       bandColor.classList.remove(color[currentIndex]);
//       bandColor.classList.add(color[currentIndex + 1]);
//     } else {
//       currentIndex = 0;
//       bandColor.classList.add(color[0]);
//     }
//   });
// }















let task_array = [
  { id: "1", task: "task one", priority: "green" },
  { id: "2", task: "task one", priority: "green" },
  { id: "3", task: "task one", priority: "green" },
  { id: "4", task: "task one", priority: "green" }
];

let add_task = document.querySelector(".add_task");
let new_ticket = document.querySelector("#new_ticket");
let ticketVisile = false;

let create_task_btn = document.querySelector(".create_task_btn");
let task_list = document.querySelector("#task_list");

let delete_task = document.querySelector(".delete_task")
// display from present array 
task_array.forEach((tick) => {
  displayTicket(tick.id, tick.task, tick.priority)
})

add_task.addEventListener("click", function () {
  if (ticketVisile) {
    console.log("visible");
    new_ticket.style.display = "none";
  } else {
    new_ticket.style.display = "flex";
  }
  ticketVisile = !ticketVisile;
});

function generateRandomeId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

// fetch prioiryt
let priority;
let select_priority = document.querySelectorAll(".select_priority");
select_priority.forEach((prio) => {
  prio.addEventListener("click", function () {
    prio.classList.add("priority-hover")
    select_priority.forEach((element) => element.classList.remove("active"));
    priority = prio.getAttribute("value");
    prio.classList.add("active");
  });
});

// shift click
document.addEventListener("keydown", function (event) {
  if (event.key === "Shift") {
    let task_details = document.querySelector("#task_details");
    console.log(task_details.value);
    console.log("Shift key pressed");
    let id = generateRandomeId()
    let tsk = {
      id,
      task: task_details.value,
      priority
    }
    task_array.push(tsk)
    console.log(task_array)
    displayTicket(id, task_details.value, priority)
  }
});

function handleLockIcon(new_task) {
  console.log(new_task);
  let id = new_task.children[1]
  let lock_div = new_task.children[3]; // .lock
  let lock_icon = lock_div.children[0]; // <i>
  let task_description = new_task.children[2];
  console.log(task_description.innerText)
  lock_icon.addEventListener("click", function (event) {
    event.stopPropagation();
    console.log(task_description)
    if (lock_icon.classList.contains("fa-lock")) {
      lock_icon.classList.remove("fa-lock");
      lock_icon.classList.add("fa-lock-open");
      task_description.setAttribute("contenteditable", "true");
      console.log(task_description)
    } else {
      lock_icon.classList.remove("fa-lock-open");
      lock_icon.classList.add("fa-lock");
      task_description.setAttribute("contenteditable", "false");
      console.log(id.innerText)
      let serach = task_array.find((tsk) => tsk.id == id.innerText)
      serach.task = task_description.innerText
      console.log(task_array)
      console.log(serach)
    }
  });
}
const color = ["green", "pink", "black", "blue"];
function handleTicketColour(new_task) {
  let bandColor = new_task.children[0];
  bandColor.addEventListener("click", function () {
    let curentColor = bandColor.classList[1];
    console.log(curentColor);
    let currentIndex = color.indexOf(curentColor);
    console.log(currentIndex);
    bandColor.classList.remove(color[currentIndex]);
    currentIndex = (currentIndex + 1) % 4
    bandColor.classList.add(color[currentIndex]);

  });
}

let filter_priority = document.querySelectorAll(".filter_priority");

filter_priority.forEach((filter) => {
  filter.addEventListener("click", function () {
    // remove active state from all filter
    let allTickets = document.querySelectorAll(".ticket");
    filter_priority.forEach(f => f.classList.remove("priority-hover"));
    // add active state to clicked filter
    filter.classList.add("priority-hover");

    let selectedColor = filter.classList[1];

    allTickets.forEach((ticket) => {
      let ticketColor = ticket.children[0].classList[1];

      ticket.style.display =
        ticketColor === selectedColor ? "flex" : "none";
    });
  });
});



filter_priority.forEach((dd) => {
  dd.addEventListener("dblclick", function () {
    if (dd.classList.contains("priority-hover")) {
      dd.classList.remove("priority-hover")
      let allTickets = document.querySelectorAll(".ticket");
      allTickets.forEach((t) => {
        t.style.display = "flex"
      })
    }
  })
})



function displayTicket(id, task, clr) {
  let new_task = document.createElement("div");
  new_task.classList.add("ticket");
  new_task.innerHTML = `
      <div class="priority_colour ${clr}"></div>
        <div class="task_id">
             ${id}
        </div>
        <div class="task-description">
          ${task}
        </div>
         <div class="lock">
    <i class="fa-solid fa-lock"></i>
  </div>
    `;
  task_list.appendChild(new_task);
  new_ticket.style.display = "none";
  ticketVisile = !ticketVisile;
  task_details.value = "";
  clr = "";
  handleLockIcon(new_task);
  handleTicketColour(new_task);
}
let selectedIdDelete=[]

  let allTickets = document.querySelectorAll(".ticket");
  allTickets.forEach((tckl) => {
    tckl.addEventListener("dblclick", function () {
      console.log(tckl)
      tckl.classList.add("active")
      let deleId = tckl.children[1].innerHTML.trim()
      if (selectedIdDelete.includes(deleId)){
        tckl.classList.remove("active")
     selectedIdDelete = selectedIdDelete.filter((del)=>{
      return del!=deleId
     })
     console.log(selectedIdDelete)
      }else{
        tckl.classList.add("active")
        selectedIdDelete.push(tckl.children[1].innerHTML.trim())
      console.log(selectedIdDelete)
      }
      
    })
  })


  delete_task.addEventListener("click",function(){
    if (selectedIdDelete.length === 0){
      return
    }else{
      
    }
  })