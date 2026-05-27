
let result = [
  {
    "Student Name": "Aqsa Asif",
    "Roll Number": 100,
    "English": 85,
    "Science": 92,
    "Urdu": 78,
    "Islamiat": 90,
    "Comp": 88,
    "Math": 95,
    "Physics": 89,
    "Chemistry": 86
  },
  {
    "Student Name": "Amina Javed",
    "Roll Number": 101,
    "English": 72,
    "Science": 80,
    "Urdu": 85,
    "Islamiat": 82,
    "Comp": 75,
    "Math": 70,
    "Physics": 78,
    "Chemistry": 74
  },
  {
    "Student Name": "Aneeqa Qasim",
    "Roll Number": 102,
    "English": 90,
    "Science": 95,
    "Urdu": 88,
    "Islamiat": 92,
    "Comp": 94,
    "Math": 98,
    "Physics": 93,
    "Chemistry": 91
  },
  {
    "Student Name": "Ayesha Ali",
    "Roll Number": 103,
    "English": 35,
    "Science": 30,
    "Urdu": 62,
    "Islamiat": 35,
    "Comp": 28,
    "Math": 50,
    "Physics": 56,
    "Chemistry": 59
  },
  {
    "Student Name": "Tariq latif",
    "Roll Number": 104,
    "English": 78,
    "Science": 82,
    "Urdu": 75,
    "Islamiat": 80,
    "Comp": 81,
    "Math": 77,
    "Physics": 79,
    "Chemistry": 76
  },
  {
    "Student Name": "Arooj Zahid",
    "Roll Number": 105,
    "English": 88,
    "Science": 90,
    "Urdu": 82,
    "Islamiat": 85,
    "Comp": 90,
    "Math": 92,
    "Physics": 87,
    "Chemistry": 89
  },
  {
    "Student Name": "Aleeza Ishaq",
    "Roll Number": 106,
    "English": 92,
    "Science": 88,
    "Urdu": 90,
    "Islamiat": 93,
    "Comp": 85,
    "Math": 89,
    "Physics": 90,
    "Chemistry": 92
  },
  {
    "Student Name": "Aleena Ali",
    "Roll Number": 107,
    "English": 70,
    "Science": 75,
    "Urdu": 68,
    "Islamiat": 72,
    "Comp": 70,
    "Math": 74,
    "Physics": 71,
    "Chemistry": 73
  },
  {
    "Student Name": "Aleeza Mohsin",
    "Roll Number": 108,
    "English": 82,
    "Science": 85,
    "Urdu": 79,
    "Islamiat": 81,
    "Comp": 83,
    "Math": 80,
    "Physics": 84,
    "Chemistry": 82
  },
  {
    "Student Name": "Arzoo Boota",
    "Roll Number": 109,
    "English": 75,
    "Science": 28,
    "Urdu": 22,
    "Islamiat": 76,
    "Comp": 74,
    "Math": 21,
    "Physics": 73,
    "Chemistry": 75
  }
]
let savedStudents = JSON.parse(localStorage.getItem('students'));

if (savedStudents) {
  result = savedStudents;
}

function updateUI() {
  grading(result);
  MarkSheet(result);
  localStorage.setItem('students', JSON.stringify(result));
}
// addStudent ..

function addStudent(){
let Name = document.getElementById('student-name').value ;
let rollNo = Number(document.getElementById('roll-no').value );
let english = Number(document.getElementById('english').value) ;
let science = Number(document.getElementById('science').value) ;
let urdu = Number(document.getElementById('urdu').value);
let islamiat = Number(document.getElementById('islamiat').value);
let computer = Number(document.getElementById('computer').value);
let math = Number(document.getElementById('math').value);
let physics = Number(document.getElementById('physics').value);
let chemistry = Number(document.getElementById('chemistry').value);

let addResult = {
"Student Name": Name,
"Roll Number": rollNo,
"English": english,
"Science": science,
"Urdu": urdu,
"Islamiat": islamiat,
"Comp": computer,
"Math": math,
"Physics": physics,
"Chemistry": chemistry,
}

if (
  isNaN(english)||isNaN(science)|| 
  isNaN(urdu)||isNaN(islamiat)|| 
  isNaN(computer)||isNaN(math)|| 
  isNaN(physics)||isNaN(chemistry)) {
    
    alert('Write in number') ;
    return;
  }
  
  let subject = [english ,science,urdu ,islamiat,computer,chemistry,math , physics] 
  if (subject.some(m => m < 0 || m > 100)) {
    alert("Write Number of marks correctly");
    return;
  }

  if (!window.currentEditRoll) {
    result.push(addResult);
  }
  localStorage.setItem('students', JSON.stringify(result));
  let users = JSON.parse(localStorage.getItem('students'))
  updateUI()
clearForm();
}
let submitForm = document.querySelector('.addBtn');
    
    function studentUpdated() {
      let roll = Number(window.currentEditRoll);
      let student = result.find(u => u['Roll Number'] === roll);
      if (!student) {
        return
      }
      
      
      student['Student Name']= document.getElementById('student-name').value ;
      student['Roll Number']= Number(document.getElementById('roll-no').value );
      student['English']= Number(document.getElementById('english').value) ;
      student['Science']= Number(document.getElementById('science').value) ;
      student['Urdu']=Number(document.getElementById('urdu').value);
      student['Islamiat'] = Number(document.getElementById('islamiat').value);
       student['Comp'] = Number(document.getElementById('computer').value);
      student['Math']= Number(document.getElementById('math').value);
      student['Physics']= Number(document.getElementById('physics').value);
      student['Chemistry']= Number(document.getElementById('chemistry').value);
     localStorage.setItem('students', JSON.stringify(result));
     updateUI()
      window.currentEditRoll = null;
clearForm()
    }
    function clearForm() {
        document.getElementById('student-name').value = '';
      document.getElementById('roll-no').value ='' ;
      document.getElementById('english').value='';
      document.getElementById('science').value='';
      document.getElementById('urdu').value='';
  document.getElementById('islamiat').value='';
  document.getElementById('computer').value='';
  document.getElementById('math').value='';
   document.getElementById('physics').value='';
 document.getElementById('chemistry').value='';
     
    }

    function handleSubmit(e) {
      if (window.currentEditRoll) {
        studentUpdated();
      }else{
        addStudent();
      }
    
    }
    submitForm.addEventListener('click' , handleSubmit );
    
    
    
    
    
    






document.querySelector('#student-add').addEventListener('click' , (e)=> {
  
  if (e.target.classList.contains('edit-btn')) {
    let roll = e.target.closest('tr').children[1].innerText;
    let edit = result.find(u => u['Roll Number'] ==  Number(roll))
    if (!edit) {
      return
    }
    document.getElementById('student-name').value = edit['Student Name'];
    document.getElementById("roll-no").value = edit['Roll Number'];
    document.getElementById("english").value = edit['English'];
    document.getElementById("science").value = edit['Science'];
    document.getElementById("urdu").value = edit['Urdu'];
    document.getElementById("islamiat").value = edit['Islamiat'];
    document.getElementById("computer").value = edit['Comp'];
    document.getElementById("math").value = edit['Math'];
    document.getElementById("physics").value = edit['Physics'];
    document.getElementById("chemistry").value = edit["Chemistry"];
    
    window.currentEditRoll = edit['Roll Number'];

  }
  
})


document.querySelector('#student-add').addEventListener('click' , (e)=>{
  if (e.target.classList.contains('del-btn')) {
    let roll = e.target.closest('tr').children[1].innerText;
    result = result.filter(u => u['Roll Number'] !=  Number(roll))
    
    localStorage.setItem('students', JSON.stringify(result));
   updateUI()
  }
  
  
})



// themeColor ..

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
      
      
    });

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
    
    
    
    // role ..
    let userRole = localStorage.getItem('role');
    let roleStatus = document.querySelector('.status');
    if (userRole === 'student'){
      roleStatus.style.display = 'none'; 
    }else {
      roleStatus.style.display='contents';      
    };
    
    
    // grading system ..

    function grading(result) {
      let studentCount = 0 ; 
      let studentPassCount = 0 ; 
      let studentfailCount = 0 ; 
      let marks ;
      let Percentage;
      let topper;
      for (let i = 0; i < result.length; i++) {
        let student = result[i];
        studentCount++
        let total=  student["English"] + 
        student["Science"] + 
        student["Urdu"] + 
        student["Islamiat"] + 
        student["Comp"] + 
        student["Math"] + 
        student["Physics"] + 
        student["Chemistry"];
        
        marks = student.Marks = total;
       Percentage = student.Percentage = Math.round((total * 100)/800);
        
        if(student.Percentage >= 90 ){
          student.grade = 'A+';
          studentPassCount++;
        }else if (student.Percentage >= 75 && student.Percentage <= 89 ) {
          studentPassCount++;
          student.grade = 'A';
        }else if (student.Percentage >= 65 && student.Percentage <= 74 ) {
          studentPassCount++;
          student.grade = 'B';
        }else if (student.Percentage >= 55 && student.Percentage <= 64 ) {
          studentPassCount++;
          student.grade = 'C';
        }else if (student.Percentage >= 45 && student.Percentage <= 54 ) {
          studentPassCount++;
          student.grade = 'D';
        }else{
          studentfailCount++
          student.grade = 'FAIL' ;
        }
      }
      topper = [...result].sort((a,b)=> b.Marks - a.Marks);
      topper =topper[0]['Student Name'];
      document.querySelector('.total').innerText= studentCount;
      document.querySelector('.passed').innerText= studentPassCount;
      document.querySelector('.failed').innerText= studentfailCount;
      document.querySelector('.Topper').innerText= topper;

    }
      grading(result);



      // searching ..

    function Searching(obj) {
      
      let search = document.getElementById('search').value.toLowerCase();
     let searched = document.getElementById('searched');  
      let table = document.getElementById('search-add');
      const reaching = obj.filter(user => user['Student Name'].toLowerCase().includes(search));
    

      if (search.length > 0) {
      searched.style.display='table';
      table.innerHTML= reaching.map(user => `
        <tr>
        <td class='marks'>${user['Student Name']}</td>
        <td class='marks'>${user['Roll Number']}</td>
        <td class='marks'>${user['English']}</td>
        <td class='marks'>${user['Science']}</td>
        <td class='marks'>${user['Urdu']}</td>
        <td class='marks'>${user['Islamiat']}</td>
        <td class='marks'>${user['Comp']}</td>
        <td class='marks'>${user['Math']}</td>
        <td class='marks'>${user['Physics']}</td>
        <td class='marks'>${user['Chemistry']}</td>
        <td class='marks'>${user['Marks']}</td>
        <td class='marks'>${user['Percentage']}</td>
        <td class='marks'>${user['grade']}</td>
        </tr>
        `).join('');
      }else{
        searched.style.display='none';
        table.innerHTML = '';
        
      }
    }
    


    let input = document.getElementById('search');
    input.addEventListener( 'input' , () => {
      Searching(result);
    });


    // MarkSheet added ..
    
    function MarkSheet(obj){
      let table = document.querySelector('#student-add');
      
      table.innerHTML = obj.map(user => `
  <tr>
  <td class='marks'>${user['Student Name']}</td>
  <td class='marks'>${user['Roll Number']}</td>
  <td class='marks'>${user['English']}</td>
  <td class='marks'>${user['Science']}</td>
  <td class='marks'>${user['Urdu']}</td>
  <td class='marks'>${user['Islamiat']}</td>
  <td class='marks'>${user['Comp']}</td>
  <td class='marks'>${user['Math']}</td>
  <td class='marks'>${user['Physics']}</td>
  <td class='marks'>${user['Chemistry']}</td>
  <td class='marks'>${user['Marks']}</td>
  <td class='marks'>${user['Percentage']}</td>
  <td class='marks'>${user['grade']}</td>
  <td class='marks'><button class='edit-btn'>Edit</button></td>
  <td class='marks'><button class='del-btn'>Delete</button></td>
        </tr>
        
`).join(''); 
};
MarkSheet(result);

