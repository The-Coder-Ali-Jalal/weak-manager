  export class Task{
    title;
    description;
    day;
    date;
    time;
    tagName;
    priority; 
    done=false;
    id;
    static deletedTasks=0;
    static numOfTasks=0; 
    constructor(){
      this.done=false;
      this.id=Task.numOfTasks+Task.deletedTasks;
      Task.numOfTasks++;
    } 
}

export class Tag{
    name;
    tasks=[];
    completedTasks=[];
    color; 
    constructor(name,color){
      this.name=name;
      this.color=color;
    }
}
export function getTasksFromLocal(){
  if(localStorage.getItem("tasks")===undefined||localStorage.getItem("tasks")===null){
      return;
  }
  let tasks=JSON.parse(localStorage.getItem("tasks"));
  let tags=JSON.parse(localStorage.getItem("tags"));
  return([tasks,tags]);
}

export function updateData(tasks,tags){
  localStorage.setItem("tasks",JSON.stringify(tasks));
  localStorage.setItem("tags",JSON.stringify(tags));
}
export function putTagsInOptions(tags,taskElements){
  for(let k=1;k<tags.length;k++){
    const tagOption=document.createElement("option");
    tagOption.value=tags[k].name;
    tagOption.innerHTML=tags[k].name;
    let tagSelect=taskElements.querySelector("#choose-tag")
    tagSelect.appendChild(tagOption);
  }
}
export function changeSelectTagColorAccordingToTag(taskOnPage,tagName,tags){
  let tagIcon=taskOnPage.querySelector("i.fa-solid.fa-tag");
  for(let tag of tags){
    if(tag.name==tagName){
      tagIcon.style=`
        color:${tag.color};
      `
      if(tagName==="default"){
        tagIcon.style.display="none";
      }
    }
  }
}
export function putTaskProperties(taskOnPage,taskInCode){
  let taskElements=taskOnPage.getElementsByClassName("task-elements")[0];
  taskInCode.day=taskOnPage.parentElement.parentElement.className.slice(4);
  if(taskOnPage.parentElement.className==="done-tasks"){
    taskInCode.done=true;
    taskInCode.day=taskOnPage.parentElement.parentElement.parentElement.className.slice(4);
  }
  taskInCode.title=taskElements.querySelector('#title').value;
  taskInCode.description=taskElements.querySelector('#description').value;
  taskInCode.time=taskElements.querySelector('#time').value;
  taskInCode.tagName=taskElements.querySelector('#choose-tag').value;
  taskInCode.priority=taskElements.querySelector('#choose-priority').value;
  taskOnPage.querySelector("h2.header").innerHTML=taskElements.querySelector('#title').value;
}

export function addEventsToCheckBox(taskOnPage,tasksOnPage,taskInCode,tasks,tags){
  const checkbox=taskOnPage.querySelector("input[type='checkbox'");
  const clonedCheckbox = checkbox.cloneNode(true);
  checkbox.parentNode.replaceChild(clonedCheckbox, checkbox);
  const doneTasks=tasksOnPage.querySelector("div.done-tasks");
  clonedCheckbox.addEventListener("change",event=>{
    if(clonedCheckbox.checked){
      doneTasks.style.display="initial";
      taskInCode.done=true;
      doneTasks.appendChild(taskOnPage);
    }else{
      taskInCode.done=false;
      tasksOnPage.appendChild(taskOnPage);
      if(doneTasks.getElementsByTagName("div").length==0){
        doneTasks.style.display="none";
      }
   
    }
    console.log(taskInCode.done);
    updateData(tasks,tags);
  })
}
export function getTasksElementsValuesFromCode(taskOnPage,taskInCode,tags){
  taskOnPage.id=taskInCode.id;
  let taskElements=taskOnPage.getElementsByClassName("task-elements")[0];
  taskElements.querySelector("#title").value=taskInCode.title;
  taskElements.querySelector("#description").value=taskInCode.description;
  taskElements.querySelector("#time").value=taskInCode.time;
  taskElements.querySelector("#choose-tag").value=taskInCode.tagName;
  taskElements.querySelector("#choose-priority").value=taskInCode.priority;
  changeSelectTagColorAccordingToTag(taskOnPage,taskInCode.tagName,tags)
}
export function createTaskElements(htmlTask,taskInCode,tags){
      htmlTask.className="task";
      htmlTask.innerHTML=`
          <div class="clickTask"></div>
          <i class="fa-solid fa-tag"></i>
          <i class="fa-solid fa-flag"></i>
          <input type="checkbox">
                      <h2 class="header"></h2>
                      <ul class="task-elements" style="z-index: 100;">
                          <li class="title" ><h3>title:</h3> <input autofocus id="title" type="text"></li>
                          <li class="description"><i class="fa-regular fa-pen-to-square"></i><h3>description :</h3>  <textarea id="description" placeholder="|about" name="description"></textarea></li>
                          <li class="time"><i class="fa-regular fa-clock"></i><h3>time :</h3><input id="time" type="time"></li>
                          <li class="tag">
                              <i class="fa-solid fa-tag"></i>
                              <h3>tag :</h3>
                              <select id="choose-tag">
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
     getTasksElementsValuesFromCode(htmlTask,taskInCode,tags);
     return htmlTask.getElementsByClassName("task-elements")[0];
}

export function deleteTask(button,ifFromAdd,tasks,tags,theTag){
    let doneTasks;
    let deletedTaskOnPage=button.parentElement.parentElement;
    let taskElements=button.parentElement;
    let wantedId=Number(deletedTaskOnPage.id);
    let DayOfDeletedTask=deletedTaskOnPage.parentElement.parentElement.className.slice(4);
    if(!DayOfDeletedTask.endsWith("day")){
      doneTasks=deletedTaskOnPage.parentElement;
      DayOfDeletedTask=deletedTaskOnPage.parentElement.parentElement.parentElement.className.slice(4);
    }
    console.log(DayOfDeletedTask);
    console.log(wantedId);
    let dayIndex=0;
    switch(DayOfDeletedTask){
      case "monday":dayIndex=1;break;
      case "tuesday":dayIndex=2;break;
      case "wednesday":dayIndex=3;break;
      case "thursday":dayIndex=4;break;
      case "friday":dayIndex=5;break;
      case "saturday":dayIndex=6;
    }
    let tagName="";
    for(let i=0;i<tasks[dayIndex].length;i++){
      console.log(tasks[dayIndex][i].id);
      if(wantedId===tasks[dayIndex][i].id){
        Task.numOfTasks--;
        Task.deletedTasks++;
        console.log(wantedId)
        tagName=tasks[dayIndex][i].tagName;
        tasks[dayIndex].splice(i,1);
        console.log("hello");
        if(!ifFromAdd){
            deletedTaskOnPage.remove();
        }
        localStorage.setItem("numOfTasks",JSON.stringify(Task.numOfTasks));
        localStorage.setItem("deletedTasks",JSON.stringify(Task.deletedTasks));
        updateData(tasks,tags);
        break;
      }
    }
    if(tagName==false)tagName="default";

    if(theTag!==null){
      for(let j=0;j<theTag.tasks.length;j++){
        if(wantedId===theTag.tasks[j].id){
          console.log("catch tag")
          DayOfDeletedTask=theTag.tasks[j].day;
          console.log(DayOfDeletedTask);

          theTag.tasks.splice(j,1);  
        }
      }
    }else{
      for(let tag of tags){
        if(tagName===tag.name){
          for(let j=0;j<tag.tasks.length;j++){
            if(wantedId===tag.tasks[j].id){
              console.log("catch tag")
              tag.tasks.splice(j,1);
            }
          }
        }
      }
    }

    taskElements.display="none";
    const overlay=document.getElementsByClassName("overlay")[0];
    if(overlay){
      overlay.style.display="none";
    }
    if(doneTasks){
      if(doneTasks.getElementsByTagName("div").length==0){
        doneTasks.style.display="none";
      }
    }

}
export function updateTaskInfo(button,day,tasks,tags,tag){
  let taskElements=button.parentElement;
  let theTaskOnPage=taskElements.parentElement;
  if(Boolean(theTaskOnPage.id)===true){
    console.log("deleted")
        deleteTask(button,true,tasks,tags,tag);
  } 
  if(taskElements.querySelector("#title").value==false){
    alert('enter a name for the task at least');
    return;
  }
  let task=new Task();
  putTaskProperties(theTaskOnPage,task);
  localStorage.setItem("numOfTasks",JSON.stringify(Task.numOfTasks));
  console.log(theTaskOnPage.id);
  theTaskOnPage.id=task.id;
  console.log(theTaskOnPage.id);
  if(task.done && theTaskOnPage.parentElement.className=="done-tasks"){
    day=day.parentElement;
  }
  let dayIndex=0;
    switch(day){
      case "monday":dayIndex=1;break;
      case "tuesday":dayIndex=2;break;
      case "wednesday":dayIndex=3;break;
      case "thursday":dayIndex=4;break;
      case "friday":dayIndex=5;break;
      case "saturday":dayIndex=6;
    }
    tasks[dayIndex].push(task);
    
    const theFlag=theTaskOnPage.getElementsByClassName("fa-flag")[0];
    console.log(taskElements.querySelector("#choose-priority").value);
      switch (taskElements.querySelector("#choose-priority").value){
        case "high":theFlag.style.color="red";theTaskOnPage.style.order="-2";break;
        case "medium":theFlag.style.color="orange";theTaskOnPage.style.order="-1";break;
      }
      for(let tag of tags){
        if(task.tagName===tag.name){tag.tasks.push(task);}
      } 
      return [theTaskOnPage,task];
}