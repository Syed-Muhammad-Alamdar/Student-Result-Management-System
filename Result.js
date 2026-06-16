function Calcul(){
    let Marks1 = Number(document.getElementById("marks-1").value);
    let Marks2 = Number(document.getElementById("marks-2").value);
    let Marks3 = Number(document.getElementById("marks-3").value);

    let totalMarks = Number(Marks1) +Number(Marks2) + Number(Marks3);
    document.getElementById("show").innerHTML="Total marks = " + totalMarks;

    let percentage = Number(totalMarks)/300;
    let ppercentage = Number(percentage)*100;
    document.getElementById("show-2").innerHTML="Percentage = " + ppercentage + "%";

    if(ppercentage>=80){
        document.getElementById("show-3").innerHTML="Grade A";
    }

    else if(ppercentage>=60){
         document.getElementById("show-3").innerHTML="Grade B";
    }

    else if(ppercentage>=40){
         document.getElementById("show-3").innerHTML="Grade C";
    }

    else{
         document.getElementById("show-3").innerHTML="Fail";
    }
    
   
    

}