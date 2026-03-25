import {getTasksFromLocal,Task,Tag,updateData,putTagsInOptions,changeSelectTagColorAccordingToTag,
  putTaskProperties,addEventsToCheckBox,getTasksElementsValuesFromCode,createTaskElements,
  deleteTask,updateTaskInfo
} from "/main.js"
let tasks=[[],[],[],[],[],[],[]]
let tags=[];



tags[0]=new Tag("default","gray");
const storedNumOfTasks=localStorage.getItem("numOfTasks");
Task.deletedTasks=JSON.parse(localStorage.getItem("deletedTasks"));
if(Task.deletedTasks==null){
  Task.deletedTasks=0;
}
if(storedNumOfTasks!==0 && storedNumOfTasks!=null && storedNumOfTasks!==undefined){
  Task.numOfTasks=JSON.parse(storedNumOfTasks);
}
if(localStorage.getItem("tasks")===undefined||localStorage.getItem("tasks")===null){
   updateData(tasks,tags);
}  
let localInfo= getTasksFromLocal();
tasks=localInfo[0];
tags=localInfo[1];
displayTasks(); 
  function plus(button){
  const htmlTask=document.createElement("div");
  htmlTask.className="task";
  let dayOfTask=button.parentElement.parentElement;
  htmlTask.innerHTML=`
       <div class="clickTask"></div>
       <i class="fa-solid fa-tag"></i>
       <i class="fa-solid fa-flag"></i>
       <input type="checkbox">
                  <h2 class="header">task</h2>
                  <ul class="task-elements" style="z-index: 100;">
                      <li class="title" ><h3>title:</h3> <input autofocus id="title" type="text"></li>
                      <li class="description"><i class="fa-regular fa-pen-to-square"></i><h3>description :</h3>  <textarea id="description" placeholder="|about" name="description"></textarea></li>
                      <li class="time"><i class="fa-regular fa-clock"></i><h3>time :</h3><input id="time" type="time"></li>
                      <li class="tag">
                          <i class="fa-solid fa-tag"></i>
                          <h3>tag :</h3>
                         <select name="" id="choose-tag">
                              <option value="default" selected>no tag</option>
                           </select> 
                          </li>
                      <li class="priority">
                          <i class="fa-regular fa-star"></i>   
                          <h3>priority :</h3> 
                          <select id="choose-priority">
                              <option value="normal" selected>Normal</option>
                              <option value="medium">Medium</option>
                              <option value="high">High</option>
                          </select>
                      </li>
                      <button class="save">save</button>
                      <button class="delete">delete<i class="fa-regular fa-trash-can"></i></button>
                      <button class="exit">x</button>
                  </ul>
  `
  dayOfTask.getElementsByClassName("tasks")[0].appendChild(htmlTask);
  let taskElements= htmlTask.getElementsByClassName("task-elements")[0];
  putTagsInOptions(tags,taskElements);
  document.getElementsByClassName("overlay")[0].style.display="initial";
  taskElements.style.display="initial";
  addEventsToTask(htmlTask);

}

   function addTask(button){
    let dayOnPage=button.parentElement.parentElement.parentElement.parentElement;
    const theTaskDay=dayOnPage.className.slice(4);
    let [theTaskOnPage,task]= updateTaskInfo(button,theTaskDay,tasks,tags,null);
    let taskElements=theTaskOnPage.getElementsByClassName("task-elements")[0];   
    taskElements.style.display="none";
    document.getElementsByClassName("overlay")[0].style.display="none";
    theTaskOnPage.draggable="true";
    theTaskOnPage.addEventListener('dragstart',event=>{
      event.dataTransfer.setData("text/plain",theTaskDay);
      event.dataTransfer.setData("number",event.target.id);
    })
    addEventsToCheckBox(theTaskOnPage,dayOnPage.getElementsByClassName("tasks")[0],task,tasks,tags);
    changeSelectTagColorAccordingToTag(theTaskOnPage,task.tagName,tags)
    updateData(tasks,tags);
}


function isTaskEmpty(taskElements){
  if(!taskElements.querySelector('#title').value)return true;
  return false;
}
 function exitTaskElements(button){
  let taskElements=button.parentElement;
  if(isTaskEmpty(taskElements)){
    taskElements.parentElement.remove();
  }
  taskElements.style.display="none";
  document.getElementsByClassName("overlay")[0].style.display="none";
}

function getTasksElements(targetTask){
  const theTaskDay=targetTask.parentElement.parentElement.className.slice(4);
  let dayIndex=0;
  switch(theTaskDay){
    case "monday":dayIndex=1;break;
    case "tuesday":dayIndex=2;break;
    case "wednesday":dayIndex=3;break;
    case "thursday":dayIndex=4;break;
    case "friday":dayIndex=5;break;
    case "saturday":dayIndex=6;
  }
  for(let j=0;j<tasks[dayIndex].length;j++){
    if(tasks[dayIndex][j].id==targetTask.id){
      getTasksElementsValuesFromCode(targetTask,tasks[dayIndex][j],tags);
    }
  }
}



function displayTasks(){
  let plusButs=document.getElementsByClassName("add-task");
  let pageTasks=document.getElementsByClassName("tasks");
  let doneTasksPage=document.getElementsByClassName("done-tasks");
  for(let i=0;i<tasks.length;i++){
    plusButs[i].addEventListener("click",event=>{
      plus(plusButs[i]);
    })
      for(let j=0;j<tasks[i].length;j++){
      const htmlTask=document.createElement("div");
      let taskElements=createTaskElements(htmlTask,tasks[i][j],tags);
      putTagsInOptions(tags,taskElements);
      const theFlag=htmlTask.getElementsByClassName("fa-flag")[0];
      console.log(taskElements.querySelector("#choose-priority").value);
          switch (taskElements.querySelector("#choose-priority").value){
          case "high":theFlag.style.color="red";htmlTask.style.order="-2";break;
          case "medium":theFlag.style.color="orange";htmlTask.style.order="-1";break;
          }
      htmlTask.querySelector("h2.header").innerHTML=taskElements.querySelector("#title").value;
      addEventsToTask(htmlTask);
      addEventsToCheckBox(htmlTask,pageTasks[i],tasks[i][j],tasks,tags);
      pageTasks[i].appendChild(htmlTask);
      if(tasks[i][j].done===true){
        doneTasksPage[i].style.display="initial";
        doneTasksPage[i].appendChild(htmlTask);
        htmlTask.querySelector("input[type='checkbox']").checked=true;
      }
    
      }
  }
  }






let tasksOnPage=document.getElementsByClassName("task");
let daysOnPage=document.getElementsByClassName("day");
let draggedTask;

for(let task of tasksOnPage){
  task.draggable=true;
  task.addEventListener("dragstart",(event)=>{
    let previousDay=event.target.parentElement.parentElement.className.slice(4);
    if(task.parentElement.className==="done-tasks"){
      console.log("hello")
      previousDay=event.target.parentElement.parentElement.parentElement.className.slice(4);
    }
    event.dataTransfer.setData("text/plain",previousDay);
    event.dataTransfer.setData("number",event.target.id);
  });
}

for(let day of daysOnPage){
  day.addEventListener("dragover",(event)=>{
    event.preventDefault();
  }); 

  day.addEventListener("drop",(event)=>{
    event.preventDefault();
    let taskId=event.dataTransfer.getData("number");
    let previousDay=event.dataTransfer.getData("text");
    console.log(taskId);
    console.log(previousDay);
    const theTaskOnPage=document.getElementById(taskId);
    console.log(theTaskOnPage);
    const taskElements=theTaskOnPage.getElementsByClassName("task-elements")[0];
    let taskIsDone=false;
    let nextDayIndex=0;
    let previousDayIndex=0;

    switch(previousDay){
      case "monday":previousDayIndex=1;break;
      case "tuesday":previousDayIndex=2;break;
      case "wednesday":previousDayIndex=3;break;
      case "thursday":previousDayIndex=4;break;
      case "friday":previousDayIndex=5;break;
      case "saturday":previousDayIndex=6;
      default: previousDay='sunday';
    }
    let nextDay=day.className.slice(4);
    switch(nextDay){
      case "monday":nextDayIndex=1;break;
      case "tuesday":nextDayIndex=2;break;
      case "wednesday":nextDayIndex=3;break;
      case "thursday":nextDayIndex=4;break;
      case "friday":nextDayIndex=5;break;
      case "saturday":nextDayIndex=6;
    }
    let movedTask=null;
    for(let j in tasks[previousDayIndex]){
      if(tasks[previousDayIndex][j].id==Number(taskId)){
        movedTask=tasks[previousDayIndex].splice(j,1)[0];
        movedTask.day=nextDay;
        taskIsDone=movedTask.done;
        tasks[nextDayIndex].push(movedTask);
       
        console.log(tasks[nextDayIndex][0]);
        console.log(nextDayIndex);
        break;
      }
    }
     addEventsToCheckBox(theTaskOnPage,day.getElementsByClassName("tasks")[0],movedTask,tasks,tags);
    updateData(tasks,tags);
    switch (taskElements.querySelector("#choose-priority").value){
      case "high":theTaskOnPage.style.order="-2";break;
      case "medium":theTaskOnPage.style.order="-1";break;
    }
    day.getElementsByClassName("tasks")[0].appendChild(theTaskOnPage);
    if(taskIsDone){
      day.getElementsByClassName("done-tasks")[0].appendChild(theTaskOnPage);
      console.log("hi")
      let doneTasksOfPreviousDay=document.getElementsByClassName(previousDay)[0].
      getElementsByClassName("done-tasks")[0];
      if(doneTasksOfPreviousDay.getElementsByClassName("task").length===0){
        doneTasksOfPreviousDay.style.display="none";
      }
      day.getElementsByClassName("done-tasks")[0].style.display="initial";
    }
    
  }); 
}

function addEventsToTask(task){
  let taskElements= task.getElementsByClassName("task-elements")[0];
  let saveBut=taskElements.querySelector("button.save");
  let deleteBut=taskElements.querySelector("button.delete");
  taskElements.querySelector("button.exit").addEventListener("click",(event)=>{
    exitTaskElements(taskElements.querySelector("button.exit"));
})
saveBut.addEventListener("click",(event)=>{
  addTask(saveBut);
})
deleteBut.addEventListener("click",(event)=>{
  deleteTask(deleteBut,false,tasks,tags,null);
})

  task.getElementsByClassName("clickTask")[0].addEventListener("click",event=>{
      document.getElementsByClassName("overlay")[0].style.display="initial";
      taskElements.style.display="initial";
  ;})
}