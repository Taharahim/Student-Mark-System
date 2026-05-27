let show = document.querySelector('.btn');
show.addEventListener('click' , (e)=>{
    let passWord = document.getElementById("pass-word");
    if (passWord.type === 'password'){
        passWord.type ='text';
        show.textContent = 'Hide';
    }else{
        passWord.type = 'password';
        show.textContent = 'Show';
    }
})

let dark = {
   '--primary-color': '#16161a',
    '--secondary-color':'#242629',
    '--button-color':'#7f5af0',
    '--hover-color':'#9370db',
}

let light = {
    '--primary-color':'#0A7C6E',
    '--secondary-color':'#644b21',
    '--button-color':'#FF6B35',
    '--hover-color':'#FAFAFA',
}

let themeChange = document.querySelector('.dark-mode');
let body = document.getElementById('body');
let root = document.documentElement;
themeChange.addEventListener('click' , (e)=>{
    
    if (themeChange.innerText === 'Turn DarkTheme') {
        for (const key in dark) {
            root.style.setProperty(key, dark[key]);
        }
        themeChange.innerText = 'Turn lightTheme';
        localStorage.setItem('theme' , 'dark');
        
    }else{
        
        for (const keys in light) {
            root.style.setProperty(keys, light[keys]);
        }
        themeChange.innerText = 'Turn DarkTheme';
        localStorage.setItem('theme' , 'light');
    }
    
})

let saved = localStorage.getItem('theme');
if(saved ==='dark'){
    for (const key in dark) {
        root.style.setProperty(key, dark[key]);
    }
    themeChange.innerText = 'Turn lightTheme';
}else if(saved === 'light'){
    
    for (const keys in light) {
        root.style.setProperty(keys, light[keys]);
    }
    themeChange.innerText = 'Turn DarkTheme';
};


const users = [
    {
        username: "admin",
        password: "123",
        role: "admin"
    },
    {
        username: "teacher",
        password: "123",
        role: "teacher"
    },
    {
    username: "student",
    password: "123",
    role: "student"
}
];


let submitBtn = document.querySelector('.submit-btn');

function LoginSystem(name , pass , user) {
    let data = user.find((value) => { return value.username === name && value.password === pass});
    
    if(data){
        localStorage.setItem('role',data.role)
        window.location.href = "dash.html";
    }else{
        alert('Invalid Credentials');
    }
}

submitBtn.addEventListener('click' , (e)=>{
    e.preventDefault();
    let userName = document.getElementById('user-name').value;
    let password = document.getElementById("pass-word").value;
    LoginSystem(userName , password , users);
})