
let tasks =['ورزش کردن','نماز خواندن','غذا خوردن']
let action;
let addTask;
let removeTask;
// console.log(tasks)

while(true){
 action = +prompt('برای اضافه کردن عدد 1 را وارد کنید \n برای حذف کردن عدد 2 را وارد کنید \n برای خارج شدن عدد 3 را وارد کنید')
 
 if(action === null || action === 3){
  break;
 }
 if(action === 1){
  addTask = prompt('لطفا آیتم خود را اضافه کنید')
  
  if(addTask && addTask.trim() !== ''){
    tasks.push(addTask)
  }
 }else if(action === 2){
   removeTask = prompt('لطفا آیتم حذفی خود را بنویسید')
 }
  if(removeTask && removeTask.trim() !== ''){
  tasks = tasks.filter(task => task !== removeTask.trim());
  }
    console.log('لیست کارها:');
  tasks.forEach((task, index) => {
    console.log(`${index + 1}. ${task}`);
  });
}