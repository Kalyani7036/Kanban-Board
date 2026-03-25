const modal=document.querySelector(".modal");
const addbtn=document.querySelector(".add");
const mainEle=document.querySelector("main");
const priorityEle=document.querySelector(".task-priority");
const allPriorityColors=document.querySelectorAll(".priority-color");
const deleteBtn=document.querySelector(".delete");
const allboxEle=document.querySelectorAll(".box");
const ticketStorageKey="kanbanTickets";
let addFlag=false;
let isDeleteActive= false;
let newPriorityColor='red';
let lockClass="fa-lock";
let unlockClass="fa-unlock";
let colorarr=['red','blue','green','pink'];
let ticketsOnUI;
/*colorarr.forEach(color=>
    createTicket("${color} color ticket",color);
)
for(let i=0;i<colorarr.length;i++)
{
    let color=colorarr[i];
    createTicket(color+" color ticket",color);
}*/
if(localStorage.getItem(ticketStorageKey))
{
    const ticketDataFromLS=localStorage.getItem(ticketStorageKey);
    ticketsOnUI=JSON.stringify(ticketDataFromLS);
}
else
{
    ticketsOnUI=[];
}
for(let i=0;i<allboxEle.length;i++)
{
    allboxEle[i].addEventListener("click",function(e){
        const selectedBoxColor=allboxEle[i].classList[1];
    });
}
addbtn.addEventListener("click",function(){
    //addFlag=!addFlag;
    if(addFlag)
    {
        modal.style.display="none";
        addFlag=false;
    } 
    else
    {
        modal.style.display="flex";
        addFlag=true;
    }
});
deleteBtn.addEventListener('click',function(e){
    if(isDeleteActive)
    {
        deleteBtn.classList.remove('delete-active');
        isDeleteActive=false;
    }
    else
    {
        deleteBtn.classList.add('delete-active');
        isDeleteActive=true;
    }
})
for(let i=0;i<allPriorityColors.length;i++)
{
    allPriorityColors[i].addEventListener("click",function(e){
        newPriorityColor=e.target.classList[1];
        for(let j=0;j<allPriorityColors.length;j++)
        {
            if(allPriorityColors[j].classList.contains('active'))
            {
                allPriorityColors[j].classList.remove('active');
            }
        }
        e.target.classList.add('active');
    });
}
mainEle.addEventListener('keydown',function(e){
    const key=e.key;
    if(key=="Shift")
    {
        createTicket(e.target.value,newPriorityColor);
        modal.style.display="none";
        addFlag=false;
        e.target.value="";
    }
    

});
function createTicket(taskName,priorityColor){
    const divEle=document.createElement("div");
    divEle.setAttribute("class","ticket");
    const uniqueId=crypto.randomUUID().split("-")[0];
    divEle.innerHTML=`
            <div class="priority ${priorityColor}"></div>
            <div class="ticketId">#${uniqueId}</div>
            <div class="task-area">${taskName}</div>
            <div class="lock"><i class="fa fa-lock"></i></div>`;
    mainEle.appendChild(divEle);
    handleTicketDelete(divEle);
    handleLockMechanism(divEle);
    handlePriorityChange(divEle);
}
function handleTicketDelete(ticket)
{
    ticket.addEventListener('click',function(e){
        if(isDeleteActive) ticket.remove();
    });
    
}
function handleLockMechanism(ticket)
{
    const lockIcon=ticket.querySelector('.lock>i');
    const taskArea=ticket.querySelector('.task-area');
    lockIcon.addEventListener('click',function(e){
        if(lockIcon.classList.contains(lockClass))
        {
            lockIcon.classList.remove(lockClass);
            lockIcon.classList.add(unlockClass);
            taskArea.setAttribute('contentEditable','true');
        }
        else
        {
            lockIcon.classList.add(lockClass);
            lockIcon.classList.remove(unlockClass);
            taskArea.setAttribute('contentEditable','false')
        }
    });
}
function handlePriorityChange(ticket)
{
    const priorityTag=ticket.querySelector(".priority");
    priorityTag.addEventListener('click',function(){
        const currColor=priorityTag.classList[1];
        priorityTag.classList.remove(currColor);
        for(let i=0;i<colorarr.length;i++)
        {
            if(colorarr[i]===currColor)
            {
                if(i==colorarr.length-1)
                {
                    priorityTag.classList.add(colorarr[0]);
                }
                else
                {
                    priorityTag.classList.add(colorarr[i+1]);
                }
            }
        }
    });
}